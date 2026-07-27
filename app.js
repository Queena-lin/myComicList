require("dotenv").config();

const path = require("path");
const express = require("express");
const dayjs = require("dayjs");
const connectDB = require("./config/db");
const methodOverride = require("method-override");
const comicRouter = require("./routes/comicRoute");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 每個 request 先確保資料庫已連線（serverless 環境下連線會被快取重複使用）
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (e) {
    next(e);
  }
});

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

//route
app.use("/comics", comicRouter);

//404處理
app.use((req, res) => {
  res.status(404).send("找不到頁面");
});

//錯誤處理
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("result", { message: "伺服器發生錯誤" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`port ${PORT} is listening...`);
});
