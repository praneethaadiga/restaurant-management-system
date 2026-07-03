import mongoose from "mongoose";
export const dbConnection = () => {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is not defined in config.env");
    return;
  }
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "RESTURANT",
    })
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.log("Database connection failed");
      console.log(err);
    });
};
