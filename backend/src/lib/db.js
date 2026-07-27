import mongoose from "mongoose"
const connectdb=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("databse connected Suucessfully");
    } catch (error) {
        console.log("db connection failed");
        process.exit(1);//1 status menas fail, 0 means fails
    }
}
export default connectdb;