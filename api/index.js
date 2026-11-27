const app = require("../server/server.js");
const connectDB = require("../server/config/db.js");

let dbConnected = false;

module.exports = async (req, res) => {
  if (!dbConnected) {
    try {
      await connectDB();
      dbConnected = true;
    } catch (err) {
      console.error("MongoDB Serverless Connection Error:", err.message);
    }
  }
  return app(req, res);
};
