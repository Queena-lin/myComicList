# 追漫紀錄（My Comic List）

一個使用 Node.js、Express 與 MongoDB 建立的漫畫觀看紀錄管理網站，支援新增、查看、修改、刪除以及關鍵字搜尋。

## 功能特色

- 查看所有漫畫紀錄
- 新增漫畫紀錄
- 查看單一漫畫詳細資訊
- 修改漫畫紀錄
- 刪除漫畫紀錄
- 依書名 / 作者 / 分類 / 平台 / 備註關鍵字搜尋

## 技術架構

- **後端**：Node.js、Express 5
- **資料庫**：MongoDB（透過 Mongoose 9 操作）
- **樣板引擎**：EJS
- **其他套件**：
  - `dayjs`：日期格式化
  - `method-override`：支援表單使用 PUT / DELETE
  - `dotenv`：環境變數管理
  - `nodemon`：開發時自動重啟（devDependency）

## 專案結構

```text
myComicList/
├── app.js                     # 主程式（設定 middleware、路由、啟動伺服器）
├── config/
│   └── db.js                  # MongoDB 連線設定
├── routes/
│   └── comicRoute.js          # RESTful 路由
├── controllers/
│   └── comicController.js     # 控制器（處理請求、操作 model、渲染 views）
├── models/
│   └── comicModel.js          # Mongoose Schema 與資料存取方法
├── public/
│   └── style.css              # 靜態樣式檔
└── views/                     # EJS 視圖
    ├── partials/
    │   ├── header.ejs
    │   └── footer.ejs
    ├── index.ejs               # 首頁（列表 / 搜尋）
    ├── show.ejs                 # 單筆紀錄詳細頁
    ├── new.ejs                  # 新增紀錄表單
    ├── edit.ejs                 # 修改紀錄表單
    └── result.ejs                # 操作結果頁
```

## 安裝與執行

### 1. 安裝套件

```bash
npm install
```

### 2. 設定環境變數

複製 `.env.example` 為 `.env`，並填入你的 MongoDB 連線字串：

```bash
cp .env.example .env
```

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/booklist?retryWrites=true&w=majority
PORT=3000   # 選填，預設為 3000
```

### 3. 啟動伺服器

```bash
# 開發模式（nodemon 自動重啟）
npm run dev

# 一般啟動
npm start
```

啟動後開啟瀏覽器造訪 `http://localhost:3000/comics`。

## 資料模型（Comic）

| 欄位     | 型別   | 說明                   |
| -------- | ------ | ---------------------- |
| title    | String | 書名（必填）           |
| author   | String | 作者                   |
| type     | String | 分類                   |
| episode  | String | 觀看進度（必填）       |
| platform | String | 觀看平台               |
| date     | Date   | 紀錄日期（預設為現在） |
| note     | String | 備註                   |

## API / 路由設計

所有路由掛載於 `/comics` 底下：

| 方法   | 路徑        | 說明                                        |
| ------ | ----------- | ------------------------------------------- |
| GET    | `/`         | 首頁，顯示所有紀錄（支援 `?keyword=` 搜尋） |
| GET    | `/new`      | 新增紀錄表單頁面                            |
| POST   | `/`         | 送出表單，建立新紀錄                        |
| GET    | `/:id`      | 查看單筆紀錄詳細內容                        |
| GET    | `/:id/edit` | 修改紀錄表單頁面（預先帶入資料）            |
| PUT    | `/:id`      | 送出表單，更新指定紀錄                      |
| DELETE | `/:id`      | 刪除指定紀錄                                |

> PUT / DELETE 透過 `method-override` 套件，在表單中以 `?_method=PUT` / `?_method=DELETE` 模擬。
