import express from "express";
import articleRouter from "./routes/articles.js";
import dotenv from "dotenv"
import methodOverride from "method-override";
import { connectDB } from "./lib/db.js";
import Article from "./models/article.js"


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// convert ejs code to html
app.set("view engine", "ejs");
app.use(express.urlencoded({extended: false}));
app.use(methodOverride('_method'));

app.get('/', async (req, res) => {  
  const articles = await Article.find().sort({createdAt: 'desc'}); 
  res.render('articles/index', {articles: articles});
})

app.use("/articles", articleRouter);

app.listen(PORT, () =>{
  console.log(`server running on port ${PORT}`);
  connectDB();
});
