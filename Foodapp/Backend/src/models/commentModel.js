const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    text : {type: String, required: true},
    user : {type: mongoose.Schema.Types.ObjectId, ref: "user", required: true},
    food : {type: mongoose.Schema.Types.ObjectId, ref: "Food", required: true},
    foodPartner : {type: mongoose.Schema.Types.ObjectId, ref: "foodPartner", required: true},
    likes : [{type: mongoose.Schema.Types.ObjectId, ref: "user"}]

}, {timestamps: true});

const commentModel = mongoose.model("comment", commentSchema);
module.exports = commentModel;