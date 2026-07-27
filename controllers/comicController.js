const Comics = require("../models/comicModel");
const dayjs = require("dayjs");

//  GET /comics/ 首頁 (查看全部漫畫/關鍵字搜尋)
exports.index = async (req, res, next) => {
  try {
    const comics = await Comics.getAll(req.query);
    return res.render("index", {
      dayjs,
      comics,
      keyword: req.query.keyword || "",
    });
  } catch (e) {
    next(e);
  }
};

// POST /comics/ 新增紀錄
exports.new = async (req, res) => {
  return res.render("new");
};

//  GET /comics/create 建立紀錄
exports.create = async (req, res, next) => {
  try {
    const comic = req.body;
    if (!comic.title.trim() || !comic.episode.trim() || !comic.date.trim()) {
      return res.render("result", {
        message: "名稱、觀看進度及紀錄日期為必填欄位",
        comic,
      });
    }
    const newComic = await Comics.create(comic);
    return res.render("result", { message: "儲存成功", newComic, dayjs });
  } catch (e) {
    next(e);
  }
};

// GET /comics/:id （id）單個漫畫頁面
exports.show = async (req, res, next) => {
  try {
    const comic = await Comics.getById(req.params.id);
    if (!comic) {
      return res.status(404).render("result", { message: "找不到此紀錄" });
    }
    return res.render("show", { comic, dayjs });
  } catch (e) {
    next(e);
  }
};

// /comics/:id/edit 單個漫畫（id） 修改頁面
exports.edit = async (req, res, next) => {
  try {
    const comic = await Comics.getById(req.params.id);
    if (!comic) {
      return res.status(404).render("result", { message: "找不到此紀錄" });
    }
    return res.render("edit", { dayjs, comic });
  } catch (e) {
    next(e);
  }
};

//PUT comics/:id 單個漫畫（id）修改
exports.update = async (req, res, next) => {
  try {
    const comic = req.body;
    if (!comic.title.trim() || !comic.episode.trim() || !comic.date.trim()) {
      return res.render("result", {
        message: "名稱、觀看進度及紀錄日期為必填欄位",
        comic,
      });
    }
    const updatedComic = await Comics.update(req.params.id, comic);
    if (!updatedComic) {
      return res.status(404).render("result", { message: "找不到此紀錄" });
    }
    return res.render("result", { message: "修改成功", dayjs, updatedComic });
  } catch (e) {
    next(e);
  }
};

//DELETE comics/:id 單個漫畫（id）刪除
exports.destroy = async (req, res, next) => {
  try {
    const ok = await Comics.destroy(req.params.id);
    if (!ok)
      return res.status(404).render("result", { message: "找不到此紀錄" });
    return res.redirect("/comics");
  } catch (e) {
    next(e);
  }
};
