import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    },
    email:{type: String,
    required: true,
        unique: true
    },
    password:{type: String,
    required: true,
    },
    phoneNumber:{type: String,
    required: false, unique: true
    },
    country:{type: String,
    required: false,
    },
    state:{type: String,
    required: false,
    },
    address:{type: String,
    required: false,
    },
    username:{type: String,
    required: false,
    unique: true}
},
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
