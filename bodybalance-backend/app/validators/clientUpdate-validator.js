const clientUpdateValidation = {
  workoutId: {
    in: ['body'],
    exists: { errorMessage: 'workoutId is required' },
    isMongoId: { errorMessage: 'workoutId must be a valid Mongo ObjectId' },
    notEmpty: { errorMessage: 'workoutId cannot be empty' },
  },
  status: {
    in: ['body'],
    exists: { errorMessage: 'status is required' },
    isIn: {
      options: [['completed', 'pending', 'skipped']],
      errorMessage: 'Status must be one of completed, pending, or skipped',
    },
    notEmpty: { errorMessage: 'status cannot be empty' },
  },
  feedback: {
    in: ['body'],
    optional: { options: { nullable: true, checkFalsy: true } },
    isString: { errorMessage: 'feedback must be a string' },
    isLength: {
      options: { max: 500 },
      errorMessage: 'feedback cannot exceed 500 characters',
    },
  },
  updateDate: {
    in: ['body'],
    optional: { options: { nullable: true, checkFalsy: true } },
    isISO8601: { errorMessage: 'updateDate must be a valid ISO-8601 date string' },
    custom: {
      options: (value) => {
        const date = new Date(value);
        if (date > new Date()) {
          throw new Error('updateDate cannot be in the future');
        }
        return true;
      },
    },
  },
};
export default clientUpdateValidation