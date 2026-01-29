const moongoose = require("mongoose");

const saveSchema = new moongoose.Schema({
  user: {
    type: moongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },
  food: {
    type: moongoose.Schema.Types.ObjectId,
    ref: "Food",
    required: true
  }
}, { timestamps: true });

const saveModel = moongoose.model("save", saveSchema);

module.exports = saveModel;
