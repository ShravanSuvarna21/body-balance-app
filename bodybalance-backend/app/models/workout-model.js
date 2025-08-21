import { Schema,model } from 'mongoose'
const workoutSchema=new Schema({
      coachId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
      clientId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

    date: {
    type: Date,
    default: Date.now
  },
 exercises: [
    {
      name: {
        type: String,
        required: true
      },
      sets: {
        type: Number
      },
      reps: {
        type: Number
      },
      duration: {
        type: String
      }
    }
  ],
   notes: {
    type: String
  },
  
},{timestamps:true})
const Workout=model('Workout',workoutSchema)
export default Workout
