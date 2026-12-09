// import User from "../models/user.model.js"
// import jwt from "jsonwebtoken"

// export const googleAuth = async (req,res)=>{

//     try{
//         const {name,email,avatar} = req.body
//         if(!email){
//             return res.status(400).json({
//                 message:"Email is required"

//             })
//         }
//         let user = await User.findOne({email})
//         if(!user){
//             user=await User.create({name,email,avatar})
//         }
//         const token=await jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})

//         res.cookie("token",token,{
//             httpOnly:true,
//             secure:true,
//             sameSite:"none",
//             maxAge:7*24*60*60*1000
//         })

//         return res.status(200).json(user)

//     } catch(error){

//         return res.status(500).json({message:`google auth error ${error}`})
//     }
// }

// export const logOut = async (req,res)=>{
//     try{

//         res.clearCookie("token",{
//             httpOnly:true,
//             secure:true,
//             sameSite:"none"
//         })

//         return res.status(200).json({
//             message:"Logged out successfully"
//         })

//     } catch(error){

//         return res.status(500).json({
//             message:`log out error ${error}`
//         })
//     }
// }

// export const logOut = async (req,res)=>{
//     try{
//         return res.clearCookie("token",{
//             httpOnly:true,
//             secure:false,
//             sameSite:"lax",
//             maxAge:7*24*60*60*1000

//         })

//     } catch(error){

//         return res.status(500).json({message:`log out error ${error}`})
//     }
// }




import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
};

export const googleAuth = async (req, res) => {
  try {
    const { name, email, avatar } = req.body;
    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name: name || email.split("@")[0],
        email,
        avatar: avatar || "",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, getCookieOptions());

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: `auth error ${error}` });
  }
};

export const logOut = async (req, res) => {
  try {
    const { maxAge, ...clearOptions } = getCookieOptions();
    res.clearCookie("token", clearOptions);

    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: `log out error ${error}`,
    });
  }
};