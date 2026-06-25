const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");
    console.log(conn.connection.host);
  } catch (error) {
    console.error("❌ MongoDB Error");
    console.error("Message:", error.message);
    console.error("Name:", error.name);
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectDB;