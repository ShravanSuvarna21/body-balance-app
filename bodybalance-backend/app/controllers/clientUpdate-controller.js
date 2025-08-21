import ClientUpdate from "../models/clientUpdate-model.js";
import { validationResult } from "express-validator";

const clientUpdateController = {};

clientUpdateController.createOrUpdate = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { workoutId, status, feedback } = req.body;
  const clientId = req.userId;

  try {
    
    let existing = await ClientUpdate.findOne({ workoutId, clientId });

    if (existing) {
    
      existing.status = status || existing.status;
      existing.feedback = feedback || existing.feedback;
      const updated = await existing.save();
      return res.json({ message: "Status updated", update: updated });
    } else {
  
      const newUpdate = new ClientUpdate({
        workoutId,
        clientId,
        status,
        feedback,
      });
      const saved = await newUpdate.save();
      return res.status(201).json({ message: "Status created", update: saved });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
export default clientUpdateController