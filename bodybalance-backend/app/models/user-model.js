import mongoose from 'mongoose'
import { Schema, model } from 'mongoose'

const userSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  contact: {
    type: String,
    required: true,
    match: /^[0-9]{10}$/
  },
  role: {
    type: String,
    enum: ['admin', 'coach', 'client'],
    default: 'coach'
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  assignedCoach: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  experience: {
    type: String,
    default: ''
  },
  certifications: {
    type: String,
    default: ''
  },
  specialization: {
    type: String,
    default: ''
  },
  height: {
    type: Number,
    required: function() {
      return this.role === 'client';
    }
  },
  weight: {
    type: Number,
    required: function() {
      return this.role === 'client';
    }
  }
}, { timestamps: true })

const User = model('User', userSchema)
export default User
