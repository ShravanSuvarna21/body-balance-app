import User from "../models/user-model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import Workout from "../models/workout-model.js";
import ClientUpdate from "../models/clientUpdate-model.js"; 


const userController = {};
userController.Register = async (req, res) => {
  const error = validationResult(req);
  if (!error.isEmpty())  {
    const formattedErrors = {};
    error.array().forEach(err => {
      formattedErrors[err.path] = err.msg;
    });
    return res.status(400).json({ errors: formattedErrors });
  }
  const { name, email, password, role, contact, assignedCoach, experience, specialization, certifications,height,weight} = req.body;

  try {
    const user = new User({ name, email, password, role,contact,experience, specialization, certifications ,height,weight });
    const salt = await bcryptjs.genSalt();
    const hash = await bcryptjs.hash(password, salt);
    const totalCount = await User.countDocuments();
    if (totalCount == 0) {
      user.role = "admin"
      user.isApproved = true;
    }
    if (totalCount > 0 && user.role == "admin") {
      return res.status(400).json({ Error: "Admin profile already exists" });
    }
    if (role === "client") {
  if (req.role === "coach") {
    user.assignedCoach = req.userId; 
  } else if (req.role === "admin" && assignedCoach) {
    user.assignedCoach = assignedCoach; 
  }
}
   user.password = hash;
await user.save();
    res.json(user);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "something went wrong" });
  }
};
userController.Login = async (req, res) => {
  const error = validationResult(req);

  if (!error.isEmpty()) {
    return res.status(400).json({ errors: error.array()});
  }
  const { email, password } = req.body;
  
  try {
    const user = await User.findOne({ email });
 
    if (!user) {
      return res.status(401).json({ Notice: "Email not registered" });
      
    }
    const isVerified = await bcryptjs.compare(password, user.password);
    if (!isVerified) {
      return res.status(401).json({ Notice: "Email or Password is invalid" });
    }
    const payload = { userId: user._id, role: user.role };
    const token = jwt.sign(payload, process.env.SECRET_KEY, {
      expiresIn: "30d",
    });
    res.json({  token: `${token}`,
      role: user.role,
      isApproved: user.isApproved, 
      message: "Login successful"});
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "something went wrong" });
  }
};

userController.Account = async (req, res) => {
  try {
    const user=await User.findById(req.userId)
    if (!user) return res.status(404).json({ error: "User not found" });
   return res.json(user)
  } catch (err) {
   return res.json(err);
  }
};
userController.singleAccount= async(req,res)=>{
    try{
       const user = await User.findById(req.userId).populate("assignedCoach", "name email contact role")
    
    if ((user.role === 'coach' || user.role === 'client') && !user.isApproved) {
      return res.status(403).json({ error: "Your account is not yet approved." });
    }
     res.json(user)
    }catch (error){
        console.log(error);
        return res.status(500).json({Error:'Somehting Went wrong'});
    }
}
userController.approveCoach = async (req, res) => {
  const coachId = req.params.id;

  try {
    if (req.role !== "admin") {
      return res.status(403).json({ error: "Only admin can approve coaches." });
    }
    const coach = await User.findById(coachId);
    if (!coach || coach.role !== "coach") {
      return res.status(404).json({ error: "Coach not found." });
    }
    coach.isApproved = true;
    await coach.save();

    res.json({ message: "Coach approved successfully", coach });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
userController.getPendingCoaches = async (req, res) => {
  try {
    if (req.role !== "admin") {
      return res.status(403).json({ error: "Only admin can view pending coaches" });
    }

    const pendingCoaches = await User.find({ role: "coach", isApproved: false });
    res.json(pendingCoaches);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};

userController.rejectCoach = async (req, res) => {
  const coachId = req.params.id;

  try {
    if (req.role !== "admin") {
      return res.status(403).json({ error: "Only admin can reject coaches." });
    }

    const coach = await User.findById(coachId);
    if (!coach || coach.role !== "coach") {
      return res.status(404).json({ error: "Coach not found." });
    }
    await coach.deleteOne();

    res.json({ message: "Coach rejected successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};

userController.approveClient = async (req, res) => {
  const clientId = req.params.id;
  try {
    if (req.role !== "coach") return res.status(403).json({ error: "Only coaches can approve clients." });
    const client = await User.findById(clientId);
    if (!client || client.role !== "client") return res.status(404).json({ error: "Client not found." });
    if (!client.assignedCoach) client.assignedCoach = req.userId;
    if (client.assignedCoach?.toString() !== req.userId) {
      return res.status(403).json({ error: "You can only approve your assigned clients." });
    }
    client.isApproved = true;
    await client.save();
    res.json({ message: "Client approved successfully", client });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
userController.getUnassignedClients = async (req, res) => {
  try {
    if (req.role !== "admin") return res.status(403).json({ error: "Only admin can view clients" });
    const clients = await User.find({ role: "client", isApproved: false, assignedCoach: null });
    res.json(clients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
userController.assignCoachToClient = async (req, res) => {
  const { clientId, coachId } = req.body;
  try {
    if (req.role !== "admin") return res.status(403).json({ error: "Only admin can assign coaches." });
    const client = await User.findById(clientId);
    const coach = await User.findById(coachId);
    if (!client || client.role !== "client") return res.status(404).json({ error: "Client not found." });
    if (!coach || coach.role !== "coach") return res.status(404).json({ error: "Coach not found." });
    client.assignedCoach = coachId;
    await client.save();
    res.json({ message: "Coach assigned successfully", client });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
userController.getPendingClients = async (req, res) => {
  try {
    if (req.role !== "coach") return res.status(403).json({ error: "Only coach can view pending clients" });
    const clients = await User.find({ role: "client", isApproved: false, assignedCoach: req.userId });
    res.json(clients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
userController.rejectClient = async (req, res) => {
  const coachId = req.params.id;
  try {
    if (req.role !== "coach") return res.status(403).json({ error: "Only coach can reject clients." });
    const coach = await User.findById(coachId);
    if (!coach || coach.role !== "client") return res.status(404).json({ error: "Client not found." });
    await coach.deleteOne();
    res.json({ message: "Client rejected successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
userController.getApprovedCoaches = async (req, res) => {
  try {
    const coaches = await User.find({ role: "coach", isApproved: true });
    res.json(coaches);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch approved coaches" });
  }
};
userController.getDashboardStats = async (req, res) => {
 
  try {
    const totalUsers = await User.countDocuments();
    const totalCoaches = await User.countDocuments({ role: "coach" });
    const pendingCoaches = await User.countDocuments({ role: "coach", isApproved: false });
    const totalClients = await User.countDocuments({ role: "client",isApproved: true });
    const unassignedClients = await User.countDocuments({ role: "client", isApproved: false, assignedCoach: null });

    res.json({
      totalUsers,
       totalCoaches,
       pendingCoaches,
      totalClients,
      unassignedClients,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};

userController.getAllUsers = async (req, res) => {
  try {
    if (req.role !== 'admin') {
      return res.status(403).json({ error: 'Only admin can view all users' });
    }

    const users = await User.find().populate('assignedCoach', 'name'); 
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

userController.getAssignedClients = async (req, res) => {
  try {
    if (req.role !== "coach") {
      return res.status(403).json({ error: "Only coaches can view assigned clients." });
    }

    const assignedClients = await User.find({
      role: "client",
      isApproved: true,
      assignedCoach: req.userId,
    }).select("name email contact");

    res.json(assignedClients);
  } catch (err) {
    console.error("Error fetching assigned clients:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};

userController.updateProfile = async (req, res) => {
  try {
    const { name, email, contact } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { name, email, contact },
      { new: true } 
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};


userController.getCoachStats = async (req, res) => {
  
  try {
    const coachId = req.userId;

    const assignedClientsCount = await User.countDocuments({
      role: "client",
      isApproved: true,
      assignedCoach: coachId,
    });
    const pendingClientsCount = await User.countDocuments({
      role: "client",
      isApproved: false,
      assignedCoach: coachId,
    });

    const totalWorkouts = await Workout.countDocuments({
      coachId: coachId,
    });

    res.json({
      assignedClientsCount,
      pendingClientsCount,
      totalWorkouts,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load stats" });
  }
};
export default userController;
