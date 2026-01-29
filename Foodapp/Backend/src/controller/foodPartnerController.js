const foodPartnerModel = require('../models/foodPartner.js');
const foodModel = require('../models/foodModel.js');

async function getFoodPartnerById(req, res) {
  const foodPartnerId = req.params.id;
  try {
    const foodPartner = await foodPartnerModel.findById(foodPartnerId);
    const foodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId });

    if (!foodPartner) {
      return res.status(404).json({ message: "Food Partner not found" });
    }
    res.status(200).json({
      message: "Food Partner fetched successfully",
      foodPartner :{
        ...foodPartner.toObject(),
        foodItems : foodItemsByFoodPartner || []
      }
    });
  } catch (error) {
    console.error("Error fetching food partner:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
module.exports = {
  getFoodPartnerById
};