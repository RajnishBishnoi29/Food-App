const userModel = require('../models/userModel') ;
const foodPartnerModel = require('../models/foodPartner')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

async function registerUser(req, res) {
    const {fullName, password, email} = req.body

    const isUserAlreadyExists = await userModel.findOne({email})

    if(isUserAlreadyExists){
        return res.status(400).json({message: "User Already exists"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({fullName, email, password:hashedPassword})

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(201).json({message: "Register Sucessfully ",
        user: {
            _id : user._id,
            email : user.email,
            fullName : user.fullName
        }
    })
}

async function loginUser (req, res) {
    const {email, password} = req.body ;

    const user = await userModel.findOne({email})

    if(!user){
       return res.status(400).json({message : "Invalid email or password"})
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
       return res.status(400).json({message: "Invalid Email or Password"})
    }

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(201).json({message: "Register Sucessfully ",
        user: {
            _id : user._id,
            email : user.email,
            fullName : user.fullName
        }
    })
}

function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({message: "User logged out sucessfully"})
}

async function registerFoodPartner (req,res) {
    const {name, email, password, phone, address, contactName} = req.body

    const isUserAlreadyExists = await userModel.findOne({email})

    if(isUserAlreadyExists){
        return res.status(400).json({message: "Food Partner Account Already exists"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const foodPartner = await foodPartnerModel.create({name, email, password: hashedPassword, phone, address, contactName})

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(201).json({message: "Register Sucessfully ",
        user: {
            _id : foodPartner._id,
            email : foodPartner.email,
            name : foodPartner.name,
            address: foodPartner.address,
            phone: foodPartner.phone,
            contactName: foodPartner.contactName
        }
    })
}

async function loginFoodPartner (req, res) {
    const {email, password} = req.body ;

    const foodPartner = await foodPartnerModel.findOne({email})

    if(!foodPartner){
       return res.status(400).json({message : "Invalid email or password"})
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if(!isPasswordValid){
       return res.status(400).json({message: "Invalid Email or Password"})
    }

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(201).json({message: "Register Sucessfully ",
        user: {
            _id : foodPartner._id,
            email : foodPartner.email,
            name : foodPartner.name
        }
    })
}

function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({message: "Food Partner logged out sucessfully"})
}

async function getCurrentUser(req, res) {
    try {
        const userId = req.user.id;
        const user = await userModel.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ fullName: user.fullName, email: user.email });
    } catch (error) {
        console.error("getCurrentUser error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = {registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner, getCurrentUser}