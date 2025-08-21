import { Schema,model } from "mongoose";
const clientUpdateSchema = new Schema({
      workoutId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Workout', 
    required: true 
  },
  clientId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['completed', 'pending', 'skipped'], 
    required: true 
  },
  feedback: { 
    type: String, 
    trim: true 
  },
  updateDate: { 
    type: Date, 
    default: Date.now 
  }
},{timestamps:true})
const ClientUpdate= model('ClientUpdate', clientUpdateSchema);
export default ClientUpdate;