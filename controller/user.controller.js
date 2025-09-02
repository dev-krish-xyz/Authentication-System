import User from "../model/User.model.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { measureMemory } from "vm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// register
const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({
      message: "all fields are required",
    });
  }
  // checking conditionals

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "user already exists",
      });
    }

    const newUser = await User.create({
      username,
      email,
      password,
    });

    console.log(newUser);
    console.log(newUser.email);
    console.log(newUser.password);

    if (!newUser) {
      return res.status(400).json({
        message: "user not registered",
      });
    }

    //token generation

    const token = crypto.randomBytes(32).toString("hex");
    console.log(token);
    newUser.verificationToken = token;
    await newUser.save();

    //send email

    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_HOST,
      port: process.env.MAILTRAP_PORT,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.MAILTRAP_USERNAME,
        pass: process.env.MAILTRAP_PASSWORD,
      },
    });

    const mailOption = {
      from: process.env.MAILTRAP_SENDERMAIL,
      to: newUser.email,
      subject: "Verify your email",
      text: `please click on the following link: ${process.env.BASE_URL}/api/v1/users/verify/${token}`, // plain‑text body
      html: "<b>Hello world?</b>",
      //provide html tag which would be clickable
    };

    (async () => {
      const info = await transporter.sendMail(mailOption);
      console.log("message sent", info.messageID);
    })();

    res.status(201).json({
      message: "user registered successfully",
      success: true,
    });
  } 
    
    catch (error) {
    res.status(400).json({
      message: "user not registered",
      error,
      success: false,
    });
    console.log(error);
  }
};



// verify
const verifyUser = async (req, res) => {
  // get token from url
  // validate
  // find user based on token
  // if not found
  // set isVerified token is true
  // remove verification token
  // save
  // return response

  const { token } = req.params;
  console.log(token);
  if (!token) {
    return res.status(400).json({
       message: "invalid token"
    });
   
  }
  const newUser = await User.findOne({ verificationToken: token });

  if (!newUser) {
    return res.status(400).json({
      message: "User not found",
    });
  }
  newUser.isVerified = true;
  newUser.verificationToken = undefined;
  await newUser.save();

  return res.status(400).json({
    message:"user verified successfully",
    success: true,
  })
  
};

// login
const login = async (req, res) => {
  const {email, password} = req.body;

  if(!email || !password) {
    return res.status(400).json({
      message: "all fields are requied"
    })
  }

  try {

    const newUser = await User.findOne({email});
    if(!newUser) {
      return res.status(400).json({
        message: "invalid user and password"
      })
    }

    const isMatch = await bcrypt.compare(password, newUser.password);

    console.log(isMatch);

    if(!isMatch){
      return res.status(400).json({
        message:"invalid email & password"
      })
    }

    const token = jwt.sign(
    {id: newUser._id, role: newUser.role},
    process.env.SECRET_KEY, 
    {expiresIn: "24h"}
  );

    const cookieOptions = {
      httpOnly : true,
      secure: true,
      maxAge: 24 * 60 * 60 * 1000,
    }

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      success: true,
      message: "login Successfull",
      token,
      user: {
        role: newUser.role,
        id: newUser._id,
        name: newUser.name
      },
    });
    
  }

  catch(error) {
    console.log(error);
    res.status(400).json({
      message: "Couldn't verify user, try again"
    })

  }


};


// get profile data
const getMe = async (req, res) => {
  try {

    const user = await User.findById(req.user.id).select('-password');
    if(!user){
      return res.status(400).json({
        success: true,
        message: "User not found"
      })
    }

     res.status(200).json({
      success: true,
      user,
      message: "you are inside the accout"
    })

  }

  catch(error){

  }
};

// logout user
const logoutUser = async (req, res) => {
  try {
    res.cookie('token', '', {});
    //expires : new Date(0);
    res.status(200).json({
      success: true,
      message: "logged out sucessfully"
    })
  }

  catch(error){

  }
}


// forgot password
const forgotPassword = async (req, res) => {
  // get email
  // find user based on email
  // reset token + reset expiry => Date.now() + 10 * 60 * 1000
  // user.save()
  // send email => design url
  try {
    
  }

  catch(error){

  }
}

// resetpassword
const resetPassword = async (req, res) => {
  // collect token from params
  // password from req.body
  const {token} = req.params;
  const {password, confPassword}  = req.body;
  if(password === confPassword){
    
  }

  try {
   const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpiry: {$gt:Date.now()}
    })
    // set password in user
    // resetToken, resetExpiry => reset
    // save
  }

  catch(error){
    console.log(error);
  }
}



export { registerUser, verifyUser, login, getMe, logoutUser, resetPassword, forgotPassword };
