// 把 database/comics.json 的既有資料匯入 MongoDB Atlas
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Comic = require("../models/comicModel");

async function seed() {
  await connectDB();

  const jsonPath = path.join(__dirname, "..", "database", "comics.json");
  const comics = JSON.parse(fs.readFileSync(jsonPath, "utf-8") || "[]");

  const count = await Comic.getAll();
  if (count.length > 0) {
    console.log(`資料庫已經有 ${count.length} 筆資料，略過匯入以避免重複。`);
    await mongoose.disconnect();
    return;
  }

  for (const c of comics) {
    await Comic.create({
      title: c.title,
      author: c.author,
      type: c.type,
      episode: c.episode,
      platform: c.platform,
      date: c.date,
      note: c.note,
    });
  }

  console.log(`已匯入 ${comics.length} 筆書籍資料`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
