import express from "express";
import cors from "cors";
import UserRoute from "./routes/UserRoute.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1/', UserRoute);

app.listen(5000, () => {
  console.log("Server berjalan di port 5000");
});