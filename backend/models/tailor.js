import mongoose from "mongoose";

const TailorSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true, 
    },
    password:{
        type:String,
        required:true,
    }
});

const Tailor = mongoose.model("Tailor",TailorSchema);//Creating a model named 'Tailor' using the TailorSchema
export default Tailor;
