const mongoose = require("mongoose");

let connectionPromise = null;

//連結資料庫
function connectDB() {
  if (!connectionPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error(
        "缺少環境變數 MONGODB_URI，請在 .env（本機）或 Vercel 專案設定中設定",
      );
    }
    connectionPromise = mongoose.connect(uri);
  }
  return connectionPromise;
}

module.exports = connectDB;
