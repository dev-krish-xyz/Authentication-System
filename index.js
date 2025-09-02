import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./utils/db.js";
//import all routes
import userRoutes from "./routes/user.routes.js";
import cookieParser from "cookie-parser";


dotenv.config();  // loads process.env from .env


// process object tesing
console.log(process.pid);
console.log(process.platform);
console.log(process.cwd());

const app = express();  // server application object


// cors
app.use(
  cors({
    origin: process.env.BASE_URL,
    credentials: true,
    methods: ["GET","POST","DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
)

app.use(express.json());  // parsing of json to req.body
app.use(express.urlencoded({extended: true}));
app.use(cookieParser()); // accessing the cookies

const port = process.env.PORT || 4000;
console.log(port);


app.get("/",(req,res) => {
  res.send("working");
});
app.get('/hello', (req, res) => {
  res.send('Hello World!');
  // checking the request object components
  console.log("Body : ",req.body);
  console.log("path", req.path);
  console.log("params", req.params);
  console.log("method", req.method);
  console.log("Query", req.query);
  console.log("Headers", req.header);
  console.log("IP", req.ip);
  console.log("URL", req.url);
  console.log("version", req.httpVersion);
});

app.get('/project', (req, res) => {
  res.send('express installation done');
});

connectDB();

//user routes
app.use("/api/v1/users", userRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});

