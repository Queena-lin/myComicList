//MongoDB 使用 Mongoose 套件
const dayjs = require("dayjs");
const mongoose = require("mongoose");
const { Schema } = mongoose;
// const connectDB = require("../config/db");
// connectDB();

//建立collection的架構
const comicSchema = new Schema({
  title: { type: String, required: true },
  author: String,
  type: String,
  episode: { type: String, required: true },
  platform: String,
  date: { type: Date, default: Date.now },
  note: String,
});

//從每個document本身的_id屬性，設定名為“id”的虛擬屬性
//** document建立時mongoDB會製造一個_id屬性（值為buffer）
//** 使用匿名函式：呼叫方法的物件為this來源（動態）
//** 使用箭頭函式：本身無this來源，會向外部環境找尋this來源（靜態）
comicSchema.virtual("id").get(function () {
  return this._id.toString();
});

//虛擬屬性只存在於DB裡，匯出便會消失（預設），因此要設定轉出時匯出
comicSchema.set("toJSON", { virtuals: true });
comicSchema.set("toObject", { virtuals: true });

//將架構包裝成model (與mongoDB的街口)
// ** 此處建立名稱要“大寫”且“單數形”，mongoose會自動轉換成“小寫”且“複數形”的collection  **
const ComicDock = mongoose.model("Comic", comicSchema);

//取得漫畫資料 參數為篩選條件(query預設為空)
//query 為空可取得所有漫畫，query.keyword -> 關鍵字搜尋
async function getAll(query = {}) {
  const { keyword } = query;
  let filter = {};

  if (keyword) {
    //跳脫正規表示式特殊字元
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // 建立不區分大小寫 (i) 的正規表達式
    const regex = new RegExp(escaped, "i");

    // 使用 Mongoose 的 $or 運算子在多個屬性中搜尋
    filter = {
      $or: [
        { title: regex },
        { author: regex },
        { type: regex },
        { platform: regex },
        { note: regex },
      ],
    };
  }

  const comics = await ComicDock.find(filter).exec();
  return comics;
}

//單個漫畫頁面 /comics:id 利用id篩選
async function getById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return ComicDock.findById(id).exec();
}

//建立新漫畫資訊
async function create(comicData) {
  const { title, author, type, episode, platform, date, note } = comicData;
  return ComicDock.create({
    title,
    author,
    type,
    episode,
    platform,
    date,
    note,
  });
}

//修改漫畫資訊
async function update(id, comicData) {
  if (!mongoose.isValidObjectId(id)) return null;
  const { title, author, type, episode, platform, date, note } = comicData;
  return ComicDock.findByIdAndUpdate(
    id,
    { title, author, type, episode, platform, date, note },
    { returnDocument: "after", runValidators: true },
    //回傳新資料（預設回傳舊資料）; 檢查格式
  ).exec();
}

//刪除漫畫資訊
async function destroy(id) {
  if (!mongoose.isValidObjectId(id)) return false;
  const result = await ComicDock.findByIdAndDelete(id).exec();
  return Boolean(result);
  //若是回傳false，表示資料庫找不到此id的紀錄（null）
  //若是資料庫斷線、權限不足或系統錯誤導致的無法刪除，會直接拋出錯誤 (Throw Error)
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  destroy,
};
