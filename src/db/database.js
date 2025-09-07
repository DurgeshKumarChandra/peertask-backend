// import mongoose from "mongoose";

// export const connectDB = async() => {
//   try {
//     const connectionInstance =await mongoose.connect(
//       `${process.env.MONGODB_URL}/${process.env.DATABASE_NAME}`
//     );
//     console.log(
//       `Database connected successfully${connectionInstance.connection.host}`
//     );
//   } catch (error) {
//     console.log("error found in databse connection",error)
//     process.exit(1);
//   }
// };


import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI; // Full URI, no need to append db name
    const connectionInstance = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB connected: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};