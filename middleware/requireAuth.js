//驗證 middleware

function requireAuth(req, res, next) {
  if (req.session && req.session.isAuthenticated) {
    return next();
    //下一個middleware才能執行
  }
  return res.status(401).render("login", { message: "請先登入" });
}

module.exports = requireAuth;
