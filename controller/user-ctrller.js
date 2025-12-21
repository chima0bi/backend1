import student from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//REGISTER USER
export const createStudents = async (req, res) => {
  const { name, email, password, phoneNumber, country, state, username } =
    req.body;
  try {
    //Check if user already exists
    const alreadyExistingUser = await student.findOne({ email });
    if (alreadyExistingUser) {
      return res
        .status(400)
        .json({ message: "User already exists, please login" });
    }
    const usernameExists = await student.findOne({ username });
    if (usernameExists) {
      return res
        .status(400)
        .json({ message: "Username already taken, please choose another" });
    }
    const phoneNumberExists = await student.findOne({ phoneNumber });
    if (phoneNumberExists) {
      return res.status(400).json({
        message: "Phone number already registered, please use another",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const students = await student.create({
      name,
      email,
      password: hashedPassword,
      phoneNumber,
      country,
      state,
      username,
    });
    return res
      .status(201)
      .json({ message: "Registration successful", students });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error creating user, Server Error", error });
  }
};

//GET ALL STUDENTS
export const getAllStudents = async (req, res) => {
  try {
    let AllStudents = await student.find();
    res.status(200).json({ message: "All students retrieved", AllStudents });
  } catch (error) {
    console.error("getAllStudents error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

//GET USER BY ID
export const getUserById = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await student.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User retrieved", user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Invalid User Id, Biko mee ya ozo", error });
  }
};
//LOGIN USER
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    //Check if user exists
    const existingUser = await student.findOne({ email });
    if (!existingUser) {
      return res
        .status(404)
        .json({ message: "User Email not found, please register" });
    }
    //Check if password is correct
    const PasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!PasswordCorrect) {
      return res
        .status(400)
        .json({ message: "Invalid password, please try again" });
    }
    //Generate JWT token
    const token = jwt.sign(
      { id: existingUser._id, email: existingUser.email },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );
    res.status(200).json({
      message: "Login successful",
      token,
      existingUser: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        phoneNumber: existingUser.phoneNumber,
        username: existingUser.username,
        password: existingUser.password,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  let userId = req.params.id;
  const {
    name,
    email,
    phoneNumber,
    password,
    country,
    state,
    address,
    username,
  } = req.body;
  try {
    const update = {
      ...(name && { name }),
      ...(email && { email }),
      ...(phoneNumber && { phoneNumber }),
      ...(password && { password }),
      ...(country && { country }),
      ...(state && { state }),
      ...(address && { address }),
      ...(username && { username }),
    };

    const user = await student.findByIdAndUpdate(userId, update, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: "User Not Found" });

    res.status(200).json({
      message: "User updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        country: user.country,
        state: user.state,
        address: user.address,
        username: user.username,
      },
    });

    // let user = await student.findById(userId);
    // if (!user) {
    //   return res.status(404).json({ message: "User Not Found" });
    // }
    // //Update required fields
    // user.name = name || user.name;
    // user.email = email || user.email;
    // user.phoneNumber = phoneNumber || user.phone;
    // user.password = password || user.password;
    // user.country = country || user.country;
    // user.state = state || user.state;
    // user.address = address || user.address;
    // user.username = username || user.username;
    // await user.save();
    // res.status(200).json({
    //   message: "User updated successfully",
    //   user: {
    //     id: user._id,
    //     name: user.name,
    //     email: user.email,
    //     phoneNumber: user.phoneNumber,
    //     country: user.country,
    //     state: user.state,
    //     address: user.address,
    //     username: user.username,
    //   },
    // });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Delete User
export const deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const existingUser = await student.findByIdAndDelete(userId);
    if (!existingUser) {
      return res.status(404).json({ message: "User does not exist" });
    }
    // await user.deleteOne()
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
