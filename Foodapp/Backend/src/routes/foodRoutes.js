const express = require('express');
const { createFood, getFoodItems } = require("../controller/foodController.js");
const { authenticateFoodPartner, authUserMiddleware } = require("../middlewares/authmiddleware.js");
const router = express.Router();
const multer = require('multer'); // Import multer for handling file uploads like images and videos
const { likeFood } = require('../controller/foodController.js');
const { saveFood } = require('../controller/foodController.js');
const {getSavedFood} = require('../controller/foodController.js');
const {addComments} = require('../controller/foodController.js');
const {getComments} = require('../controller/foodController.js');
const { likeComment } = require('../controller/foodController.js');

const upload = multer({ storage: multer.memoryStorage() }); // Configure multer to use memory storage

// Route to create a new food item, protected by authentication middleware
// POST /api/food /[protected]
router.post("/", authenticateFoodPartner, upload.single("video"), createFood);

// GET /api/food/ - Get all food items (public route)
router.get("/", authUserMiddleware, getFoodItems);

router.post("/like", authUserMiddleware, likeFood);

router.post('/save', authUserMiddleware, saveFood)

router.get('/saved', authUserMiddleware, getSavedFood)

router.post('/comments', authUserMiddleware, addComments)

router.get("/comments/:foodId/:foodPartnerId", getComments);

router.post("/comments/:id/like", authUserMiddleware, likeComment);





module.exports = router;