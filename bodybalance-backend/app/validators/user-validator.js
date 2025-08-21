import User from "../models/user-model.js";
const userRegisterValidation = {
  name: {
    in: ["body"],
    exists: {
      errorMessage: "Name field is required",
    },
    notEmpty: {
      errorMessage: "Name cannot be empty",
    },
  },
  email: {
    in: ["body"],
    exists: {
      errorMessage: "Email filed is required",
    },
    notEmpty: {
      errorMessage: "Email cannot be empty",
    },
    isEmail: {
      errorMessage: "Email format is not valid",
    },
    normalizeEmail: true,
    trim: true,
    custom: {
    options: async function (value) {
      const user = await User.findOne({ email: value });
      if (user) {
        throw new Error("User already exists");
      }
      return true;
    },
  },
},
  password: {
    in: ["body"],
    exists: {
      errorMessage: "password filed is required",
    },
    notEmpty: {
      errorMessage: "Password cannot be empty",
    },
    trim: true,
    isStrongPassword: {
      options: {
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
        minLength: 8,
        maxLength: 12,
      },
      errorMessage:
        "Password must be 8-12 characters and include uppercase, lowercase, number, and symbol",
    },
  },
  role: {
    in: ["body"],
    isIn: {
      options: [["admin", "coach", "client"]],
      errorMessage: "Invalid role",
    },
    trim: true,
  },
  contact: {
    in:['body'],
    exists: {
      errorMessage: "Name field is required",
    },
    notEmpty: {
      errorMessage: "Name cannot be empty",
    },
    // match: /^[0-9]{10}$/, // accepts 10-digit numbers
    isLength: {
      options: { min: 10, max: 10 },
      errorMessage: "Contact must be exactly 10 digits",
    },
    isNumeric: {
      errorMessage: "Contact must contain only numbers",
    },
     custom: {
    options: async (value) => {
      const repeated = /^(\d)\1{9}$/; // e.g. 1111111111
      const sequential = /^(1234567890|0987654321)$/;

      if (repeated.test(value)) {
        throw new Error("Contact number cannot be all repeated digits");
      }

      if (sequential.test(value)) {
        throw new Error("Contact number cannot be a simple sequence");
      }

      // OPTIONAL: check if contact already exists in DB
      const existing = await User.findOne({ contact: value });
      if (existing) {
         throw new Error("Contact number already exists");
      }
      return true;
    },
  }
  },
  experience: {
  in: ["body"],
  optional: true,
  trim: true,
  isLength: {
    options: { max: 100 },
    errorMessage: "Experience must be less than 100 characters",
  }
},
certifications: {
  in: ["body"],
  optional: true,
  trim: true,
  isLength: {
    options: { max: 100 },
    errorMessage: "Certifications must be less than 100 characters",
  }
},
specialization: {
  in: ["body"],
  optional: true,
  trim: true,
  isLength: {
    options: { max: 50 },
    errorMessage: "Specialization must be less than 50 characters",
  }
},

};

const userLoginValidation = {
  email: {
    in: ["body"],
    exists: {
      errorMessage: "Email filed is required",
    },
    notEmpty: {
      errorMessage: "Email cannot be empty",
    },
    isEmail: {
      errorMessage: "Email format is not valid",
    },
    normalizeEmail: true,
    trim: true,
  },
  password: {
    in: ["body"],
    exists: {
      errorMessage: "password filed is required",
    },
    notEmpty: {
      errorMessage: "Password cannot be empty",
    },
    trim: true,
    isStrongPassword: {
      options: {
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
        minLength: 8,
        maxLength: 12,
      },
      errorMessage:
        "Password must be 8-12 characters and include uppercase, lowercase, number, and symbol",
    },
  },
};
export { userRegisterValidation, userLoginValidation };
