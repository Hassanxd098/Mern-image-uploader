const mongoose =require("mongoose")
const produtSchema=mongoose.Schema({
    name:String,
    description:String,
    price:Number,
    image:String,

});
module.exports=mongoose.model("product",produtSchema);