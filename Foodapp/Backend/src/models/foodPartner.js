const mongoose = require('mongoose');

const foodPartnerSchema = new mongoose.Schema({
    name : {type: String, require: true},
    contactName : {type: String, require: true},
    email: {type: String, require: true, unique: true},
    phone: {type: String, require: true},
    address: {type: String, require: true},
    password: {type: String, required: true},
    avatarUrl: { type: String, default: "" }

})

const foodPartnerModel = mongoose.model("foodPartner", foodPartnerSchema)
module.exports = foodPartnerModel 