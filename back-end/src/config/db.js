import mongoose from "mongoose";

export const connectDataBase  = async () => {
  try{
      await mongoose.connect(process.env.MONGO_URI)
      console.log("database connect")
      
  }catch(error){
    console.error(error);
    next()

  }

}
export default connectDataBase

