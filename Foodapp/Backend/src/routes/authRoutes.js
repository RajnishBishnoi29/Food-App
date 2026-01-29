const express = require('express');
const { registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner, getCurrentUser } = require("../controller/authController.js");
const {authUserMiddleware } = require("../middlewares/authmiddleware.js");

const router = express.Router()

//user routes
router.post('/user/register',registerUser)            //req,res is known as controller
router.post('/user/login',loginUser) 
router.post('/user/logout', logoutUser)


//food partner routes
router.post('/food-partner/register', registerFoodPartner)
router.post('/food-partner/login', loginFoodPartner)
router.post('/food-partner/logout', logoutFoodPartner)
router.get('/me', authUserMiddleware, getCurrentUser)


module.exports = router