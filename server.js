const express = require("express"); //lấy express
const http = require("http"); //lấy http server của nodejs
const { Server } = require("socket.io"); //lấy class server của socket.io

const app = express(); //express app

const path = require("path");
app.use(express.static(path.join(__dirname, "public"))); //Những file mà Browser được phép truy cập trực tiếp.

const server = http.createServer(app); //tạo http server. đây là server thật

const io = new Server(server); //gắng socket lên http

const initSocket = require("./socket");

initSocket(io);

server.listen(3000, () => {
  console.log("Server is running...");
});

io.on("connection", (socket) => {

});
