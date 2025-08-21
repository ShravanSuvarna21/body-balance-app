import Workout from "../models/workout-model.js"
const workoutValidation={
       coachId: {
    in: ["body"],
    isMongoId: {
      errorMessage: "Invalid Coach ID",
    },
  },
  clientId: {
    in: ["body"],
    isMongoId: {
      errorMessage: "Invalid Client ID",
    },
  },
     date: {
    in: ["body"],
    exists: {
      errorMessage: "date is required",
    },
    notEmpty: {
      errorMessage: "Date must be a valid ISO8601 format",
    },
    custom: {
    options: (value) => {
      return new Date(value) >= new Date().setHours(0, 0, 0, 0);
    },
    errorMessage: 'Date cannot be in the past',
  },
  },
    'exercises': {
    in: ['body'],
    isArray: {
      options: { min: 1 },
      errorMessage: 'Exercises must be an array with at least one item',
    },
  },
  'exercises.*.name': {
    in: ['body'],
    exists: {
      errorMessage: 'Exercise name is required',
    },
    notEmpty: {
      errorMessage: 'Exercise name cannot be empty',
    },
    isString: {
      errorMessage: 'Exercise name must be a string',
    },
    isLength: {
      options: { min: 2, max: 100 },
      errorMessage: 'Exercise name must be between 2 and 100 characters',
    },
  },
  'exercises.*.sets': {
    in: ['body'],
    optional: true,
    isInt: {
      options: { min: 1, max: 100 },
      errorMessage: 'Sets must be a number between 1 and 100',
    },
  },
  'exercises.*.reps': {
    in: ['body'],
    optional: true,
    isInt: {
      options: { min: 1, max: 100 },
      errorMessage: 'Reps must be a number between 1 and 100',
    },
  },
  'exercises.*.duration': {
    in: ['body'],
    optional: true,
    matches: {
  options: [/^\d+\s?(sec|secs|seconds|min|mins|minutes|hr|hrs|hours)$/],
  errorMessage: 'Duration must be like "30 secs", "10 min", etc.',


    },
  },
  notes: {
  in: ['body'],
  optional: true,
  isString: {
    errorMessage: 'Notes must be a string',
  },
  isLength: {
    options: { max: 500 },
    errorMessage: 'Notes must be at most 500 characters long',
  },
},
}
export default workoutValidation