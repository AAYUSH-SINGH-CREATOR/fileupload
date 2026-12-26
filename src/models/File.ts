import mongoose from "mongoose";

const fileschema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    imageUrl:{
        type: String
    },
    tags:{
        type:String
    },
    email:{
        type: String
    }
    
})

const file = mongoose.model("File", fileschema);
export default file;