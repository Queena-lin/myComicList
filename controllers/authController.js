// 登入 / 登出邏輯

// GET /login 登入頁面
exports.showLogin = async (req, res) => {
  return res.render("login", { message: null });
};

// POST /login 傳送登入資訊並驗證
exports.login = async (req, res, next) => {
  try {
    const { password } = req.body;
    if (password === process.env.ADMIN_PASSWORD) {
      req.session.isAuthenticated = true;
      return res.redirect("/comics");
    }
    return res.status(401).render("login", { message: "密碼錯誤" });
  } catch (e) {
    next(e);
  }
};

// POST /logout 登出
exports.logout = async (req, res) => {
  req.session.destroy(() => {
    res.redirect("/comics");
  });
};
