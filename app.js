require("dotenv").config();

const path = require("path");
const express = require("express");
const dayjs = require("dayjs");
const connectDB = require("./config/db");
const methodOverride = require("method-override");
const comicRouter = require("./routes/comicRoute");
const authRouter = require("./routes/authRoute");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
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
app.set("trust proxy", 1);
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: "session",
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, //一天,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  }),
);

// 將整個 session 物件掛載到 locals（全域）,所有ejs都可以使用
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

//route
app.use("/", authRouter);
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

// 本機開發時才自行監聽 port；部署在 Vercel 時由 Vercel 接手處理 request/response，
// 因此只在直接執行「node app.js」時才呼叫 app.listen()
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`port ${PORT} is listening...`);
  });
}

// Vercel 需要這支檔案匯出 Express app 本身，才能當作 serverless function 使用
module.exports = app;
