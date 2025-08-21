const coachInfoValidations={
    fitnessGoal: {
    in: ['body'],
    exists: {
      errorMessage: 'Fitness goal is required',
    },
    isString: {
      errorMessage: 'Fitness goal must be a string'
    },
    trim: true,
    notEmpty: {
      errorMessage: 'Fitness goal cannot be empty'
    }
  },
  medicalConditions: {
    in: ['body'],
    optional: { nullable: true },
    isString: {
      errorMessage: 'Medical conditions must be a string'
    },
    trim: true
  }
}
export default coachInfoValidations