const express = require("express");
const { authUserMiddleware } = require("../middlewares/authmiddleware");
const { getFoodPartnerById } = require("../controller/foodPartnerController");

const router = express.Router();

// /api/food-partner/:partnerId - Get food partner details by ID (public route)

router.get("/:id", authUserMiddleware, getFoodPartnerById);

module.exports = router;