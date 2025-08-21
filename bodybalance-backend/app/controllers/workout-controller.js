 import Workout from "../models/workout-model.js";
import User from "../models/user-model.js";
import clientUpdate from "../models/clientUpdate-model.js"
import { validationResult } from "express-validator";
const workoutController = {};
workoutController.create = async (req, res) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    return res.status(400).json({ errors: error.array() });
  }
  const { coachId, clientId, date, exercises, notes } = req.body;
   if (coachId === clientId) {
    return res.status(400).json({ error: "Coach and Client cannot be the same user." });
  }
  try {
    const coach = await User.findById(coachId);
    const client = await User.findById(clientId);
console.log("🚨 Debug Assigned Coach Check:");
console.log("Client ID:", clientId);
console.log("Coach ID (from body):", coachId);
console.log("Client.assignedCoach (from DB):", client.assignedCoach?.toString());

 if (coach.role !== 'coach') {
      return res.status(400).json({ error: "Provided coachId does not belong to a coach." });
    }

    else if (client.role !== 'client') {
      return res.status(400).json({ error: "Provided clientId does not belong to a client." });
    }
    if (!client.assignedCoach || client.assignedCoach.toString() !== coachId) {
    console.log("Client.assignedCoach (from DB):", client.assignedCoach?.toString());

      return res.status(403).json({ error: "This client is not assigned to you." });
    }
  
     
    const newWorkout = new Workout({
      coachId,
      clientId,
      date,
      exercises,
      notes,
    });
  
    const createWorkout = await newWorkout.save();
    res.status(201).json({ message: "Workout created", createWorkout });
  } catch (error) {
    console.error("Workout creation error:", error);
    res.status(500).json({ error: "something went wrong" });
  }
};
workoutController.getWorkoutsForCoach = async (req, res) => {
  
  try {
    let workouts;

    if (req.role === 'admin') {
      workouts = await Workout.find(); 
    } else if (req.role === 'coach') {
      workouts = await Workout.find({ coachId: req.userId })  
    } else {
      return res.status(403).json({ error: "Access denied" });
    }
         if (!workouts || workouts.length === 0) {
      return res.status(404).json({ error: "No workouts found" });
    }
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: "Server error while fetching workouts" });
  }
};
workoutController.getWorkoutsForClient = async (req, res) => {
  try {
    
    let workouts
    if (req.role === 'client') {
      workouts = await Workout.find({ clientId: req.userId}); 
    } else {
      return res.status(403).json({ error: "Access denied" });
    }
        if (!workouts || workouts.length === 0) {
      return res.status(404).json({ error: "No workouts found" });
    }

    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: "Server error while fetching workouts" });
  }
};
workoutController.getWorkoutById = async (req, res) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    return res.status(400).json({ errors: error.array() });
  }
console.log('Workout ID from URL:', req.params.id);
  const userId = req.userId; // From token
  const role = req.role
  const workoutId = req.params.id;

  try {
    const workout = await Workout.findById(workoutId);
    if (!workout) {
      return res.status(404).json({ error: "Workout not found" });
    }

    
    if (role === "coach" &&  workout.coachId.toString() !== userId) {
      return res.status(403).json({ error: "Access denied: This workout is not assigned to you." });
    }
    res.json(workout);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while fetching workout" });
  }
};


workoutController.deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findByIdAndDelete(req.params.id);
    if (!workout) return res.status(404).json({ error: "Workout not found" });

    res.json({ message: "Workout deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error while deleting workout" });
  }
};

workoutController.getWorkoutsForSpecificClient = async (req, res) => {
  const coachId = req.userId; 
  const { clientId } = req.params;

  try {
    const client = await User.findById(clientId);
    if (!client || client.role !== 'client') {
      return res.status(404).json({ error: 'Client not found' });
    }

    if (!client.assignedCoach || client.assignedCoach.toString() !== coachId) {
      return res.status(403).json({ error: 'You are not assigned to this client' });
    }

    const workouts = await Workout.find({ clientId });
    const workoutIds = workouts.map(w => w._id);
    
    const clientUpdates = await clientUpdate.find({
      clientId,
      workoutId: { $in: workoutIds }
    });

    const statusMap = {};
    clientUpdates.forEach(update => {
      statusMap[update.workoutId.toString()] = update.status;
    });

    const workoutsWithStatus = workouts.map(workout => {
      const w = workout.toObject();
      w.status = statusMap[workout._id.toString()] || "Not Submitted";
      return w;
    });

    res.json(workoutsWithStatus);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while fetching client workouts' });
  }
};


workoutController.getTotalWorkoutsForCoach = async (req, res) => {
  try {
    const coachId = req.userId;

    if (req.role !== 'coach') {
      return res.status(403).json({ error: 'Only coaches can access this count' });
    }

    const totalWorkouts = await Workout.countDocuments({ coachId });

    res.json({ total: totalWorkouts });
  } catch (err) {
    console.error("Workout count error:", err);
    res.status(500).json({ error: 'Failed to get total workouts' });
  }
};

export default workoutController;
