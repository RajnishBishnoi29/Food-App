const moongoose = require("mongoose");
const likeSchema = new moongoose.Schema({
  user: {
    type: moongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },
  food : {
    type: moongoose.Schema.Types.ObjectId,
    ref: "food",
    required: true
  },
  likeCount :{
    type: Number,
    default: 0 
  }
},{ timestamps: true });

const Like = moongoose.model("like", likeSchema);

module.exports = Like;