// require("dotenv").config();
import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});
import http from "http";
import { initializeSocket } from "./socket/socket.js";
import connectToDb from "./db/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 8000;

const server = http.createServer(app);

connectToDb()
  .then(() => {
    initializeSocket(server);

    server.listen(PORT, () => {
      console.log(`Server is running on port : ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
  });
