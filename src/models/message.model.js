import mongoose from "mongoose";

const messageSchema=new mongoose.Schema({
    message:{
        type:String,
        require:true,
        
    },
    code:{
        type:String,
        
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    extra:{
        type:String
    }    
},{
    timeseries:true,
    timestamps:true
});

const messageModel =new mongoose.model("message",messageSchema);
export default messageModel;