const mongoose = require("mongoose")
const productsSchema = new mongoose.Schema({
    name: {type: String, required:true},
    category: {type: String, required: true},
    price: {type: String, required: true, min: 0 },
    image: {type: String},
    stock: {type: Number, default: 0}

})
const product = mongoose.model("product", productsSchema)