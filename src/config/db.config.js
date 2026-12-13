import mongoose from "mongoose";

async function connectDb() {
    try{
        if(!process.env.MONGODB_URL){
            console.log("missing MongoDb URI");
        }
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDb Connected");
    }
    catch(err){
        console.log("Mongodb Error:",err);
    }
}

export default connectDb;