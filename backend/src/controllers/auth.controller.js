import User from "../models/User.js"
import bcrypt from "bcryptjs" 
import { generateToken } from "../lib/utils.js";
import { sendWelcomeEmail } from "../emails/emailHandlers.js";
import cloudinary from "../lib/cloudinary.js"
export const signup=async(req,res)=>{
    const{fullname,email,password}=req.body;
    try {
        if(!fullname || !email || !password){
            return res.status(400).json({
                message:"All filed are require"
            })
        }
        const user=await User.findOne({email:email});
        if(user){
            return res.status(400).json({message:"User already exist"});
        }
        const hashedpassowrd=await bcrypt.hash(password,10);
        const newUser=new User({
            fullname,email,password:hashedpassowrd
        })
        if(newUser){
            generateToken(newUser._id,res)
            await newUser.save();
            res.status(201).json({
                _id:newUser._id,
                fullname:newUser.fullname,
                email:newUser.email,
                profilepic:newUser.profilePic
            })
            try{
                await sendWelcomeEmail(newUser.email,newUser.fullname,process.env.CLIENT_URL);
            }
            catch(error){
                console.log("Failed to send welcome email:",error);
            }
        }
        else return res.status(200).json({message:"invalid user data"});
    } 
    catch (error) {
        console.log("error in signup controller:"+error);
        res.status(500).json({message:"Internal server error"});
    }
};
export const login=async(req,res)=>{
    const{email,password}=req.body;
    try {
        if(!email || !password){
            return res.status(400).json({message:"email and password are required"});
        }
        const user=await User.findOne({email});
        if(!user) return res.status(400).json({message:"Invalid credentials"});
        const isPasswordCorrect=await bcrypt.compare(password,user.password);
        if(!isPasswordCorrect) return res.status(400).json({message:"invalid credentials"});
        generateToken(user._id,res);
        res.status(200).json({
            _id:user._id,
            fullname:user.fullname,
            email:user.email,
            profilePic:user.profilePic
        });
    } catch (error) {
        console.log("error in login controller",error);
        res.status(500).json({message:"Internal server Error"});
    }
}
export const logout = (_, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.status(200).json({ message: "Logged out successfully" });
};
export const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    if (!profilePic) return res.status(400).json({ message: "Profile pic is required" });

    const userId = req.user._id;

    const uploadResponse = await cloudinary.uploader.upload(profilePic);

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: uploadResponse.secure_url },
      { new: true }
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log("Error in update profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
