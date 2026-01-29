const foodModel = require("../models/foodModel.js");
const likeModel = require("../models/likesModel.js");
const saveModel = require("../models/saveModel.js");
const commentModel = require("../models/commentModel.js");
const storageService = require("../services/storageService.js");
const { v4: uuid } = require("uuid");
const { default: mongoose } = require("mongoose");

// Create a new food item
async function createFood(req, res) {
  try {
    const fileUploadResult = await storageService.uploadFile(
      req.file.buffer,
      uuid()
    );

    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: fileUploadResult.url,
      foodPartner: req.foodPartner._id,
    });

    res.status(201).json({
      message: "Food Item Created Successfully",
      food: foodItem,
    });
  } catch (err) {
    console.error("createFood error:", err);
    res.status(500).json({ error: "Failed to create food item" });
  }
}

// Get all food items with user-specific like/save info
async function getFoodItems(req, res) {
  try {
    const user = req.user; // Authenticated user
    const foodItems = await foodModel
      .find({}).sort({ createdAt: -1 })
      .populate("foodPartner", "_id name");

    const foodWithUserStatus = await Promise.all(
      foodItems.map(async (food) => {
        const isLiked = await likeModel.exists({ food: food._id, user: user._id });
        const isSaved = await saveModel.exists({ food: food._id, user: user._id });
        const likeCount = await likeModel.countDocuments({ food: food._id });

        return {
          ...food.toObject(),
          likeCount,
          isLiked: !!isLiked,
          isSaved: !!isSaved,
        };
      })
    );

    res.status(200).json({
      message: "Food Items fetched successfully",
      foodItems: foodWithUserStatus,
    });
  } catch (err) {
    console.error("Error fetching food items:", err);
    res.status(500).json({ error: "Failed to fetch food items" });
  }
}

// Like or unlike a food item
async function likeFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    const isAlreadyLiked = await likeModel.findOne({ user: user._id, food: foodId });
    let likeCount;

    if (isAlreadyLiked) {
      await likeModel.deleteOne({ user: user._id, food: foodId });
      likeCount = await likeModel.countDocuments({ food: foodId });
      return res.status(200).json({ message: "Food item unliked", isLiked: false, likeCount });
    }

    await likeModel.create({ user: user._id, food: foodId });
    likeCount = await likeModel.countDocuments({ food: foodId });
    return res.status(201).json({ message: "Food item liked", isLiked: true, likeCount });
  } catch (err) {
    console.error("likeFood error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

// Save or unsave a food item
async function saveFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    const isAlreadySaved = await saveModel.findOne({ user: user._id, food: foodId });

    if (isAlreadySaved) {
      await saveModel.deleteOne({ user: user._id, food: foodId });
      return res.status(200).json({ message: "Food item unsaved", isSaved: false });
    }

    await saveModel.create({ user: user._id, food: foodId });
    return res.status(201).json({ message: "Food item saved", isSaved: true });
  } catch (err) {
    console.error("saveFood error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

// Get all saved foods for the authenticated user
// Get all saved foods for the authenticated user
async function getSavedFood(req, res) {
  try {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "User not authenticated" });

    const savedFoods = await saveModel
      .find({ user: userId })
      .populate({
        path: "food",
        populate: { path: "foodPartner", select: "_id name" },
      });

    // Format response similar to getFoodItems
    const formattedFoods = await Promise.all(
      savedFoods.map(async (saved) => {
        if (!saved.food) return null; // skip if food is missing (deleted)
        const food = saved.food;

        const isLiked = await likeModel.exists({ food: food._id, user: userId });
        const isSaved = true; // because we are in saved foods
        const likeCount = await likeModel.countDocuments({ food: food._id });

        return {
          ...food.toObject(),
          likeCount,
          isLiked: !!isLiked,
          isSaved,
        };
      })
    );

    res.status(200).json({
      message: "Saved foods fetched successfully",
      foodItems: formattedFoods.filter(Boolean), // remove nulls
    });
  } catch (error) {
    console.error("Error fetching saved foods:", error.message);
    res.status(500).json({ error: "Failed to fetch saved foods" });
  }
}

async function addComments(req, res) {
  try {
    const { foodId , foodPartnerId, text } = req.body;
    const userId = req.user.id; // Authenticated user ID

    // Validate foodId and foodPartnerId
    
    

    if (!mongoose.Types.ObjectId.isValid(foodId)){
      return res.status(400).json({ error: "Invalid foodId" });
    }
    if (!mongoose.Types.ObjectId.isValid(foodPartnerId)){
      return res.status(400).json({ error: "Invalid foodPartnerId" });
    }

    //Create Comment 
    const newComment = await commentModel.create({
      text,
      user: userId,
      food: foodId,
      foodPartner: foodPartnerId
    });
    

    res.status(201).json({
      message: "Comment created successfully",
      comment: newComment
    });

  } catch (error) {
    console.error("Error fetching comments:", error.message);
    res.status(500).json({ error: "Failed to add comment" });
  }
}

async function getComments(req, res) {
  try {
    const { foodId, foodPartnerId } = req.params;

    // Validate IDs
    if (!mongoose.Types.ObjectId.isValid(foodId)) {
      return res.status(400).json({ error: "Invalid food ID" });
    }
    if (foodPartnerId && !mongoose.Types.ObjectId.isValid(foodPartnerId)) {
      return res.status(400).json({ error: "Invalid food partner ID" });
    }

    // Build query
    const query = { food: foodId };
    if (foodPartnerId) query.foodPartner = foodPartnerId;

    // Fetch comments
    const comments = await commentModel
      .find(query)
      .populate("user", "name email")
      .populate("food", "name")
      .populate("foodPartner", "name")
      .populate("likes", "name"); // assuming likes are users

    if (!comments.length) {
      return res.status(404).json({ message: "No comments found" });
    }

    // Map to include like count
    const commentsWithLikes = comments.map(c => ({
      ...c.toObject(),
      likesCount: c.likes ? c.likes.length : 0,
      likedByCurrentUser: c.likes?.some(like => like._id.toString() === req.user?._id?.toString()) || false
    }));

    res.status(200).json({
      message: "Comments fetched successfully",
      count: commentsWithLikes.length,
      comments: commentsWithLikes,
    });

  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ error: "Failed to fetch comments" });
  }
}

// Toggle or increment like for a comment
async function likeComment(req, res) {
  try {
    const { commentId } = req.params;
    const userId = req.user._id; // assuming req.user is set by auth middleware req.user?._id;

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({ error: "Invalid comment ID" });
    }

    const comment = await commentModel.findById(commentId);
    if (!comment) return res.status(404).json({ error: "Comment not found" });

    // Check if user already liked the comment
    const alreadyLiked = comment.likes.includes(userId);

    if (!alreadyLiked) {
      // Increment like by adding userId to likes array
      comment.likes.push(userId);
      await comment.save();
      return res.status(200).json({ message: "Comment liked", likesCount: comment.likes.length });
    } else {
      // Optional: unlike
      comment.likes = comment.likes.filter(id => id.toString() !== userId.toString());
      await comment.save();
      return res.status(200).json({ message: "Comment unliked", likesCount: comment.likes.length });
    }
  } catch (err) {
    console.error("Error liking comment:", err);
    res.status(500).json({ error: "Failed to like comment" });
  }
}

async function deleteComment(req, res) {
  try {
    const { commentId } = req.params;
    const userId = req.user._id; // assuming req.user is set by auth middleware

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({ error: "Invalid comment ID" });
    }

    const comment = await commentModel.findById(commentId);
    if (!comment) return res.status(404).json({ error: "Comment not found" });

    // Check if user is the author of the comment
    if (comment.user.toString() !== userId.toString()) {
      return res.status(403).json({ error: "Not authorized to delete this comment" });
    }

    await commentModel.findByIdAndDelete(commentId);
    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Error deleting comment:", error);
    res.status(500).json({ error: "Failed to delete comment" });
  }
}

module.exports = {
  createFood,
  getFoodItems,
  getSavedFood,
  getComments,
  addComments,
  likeFood,
  saveFood,
  likeComment
};
