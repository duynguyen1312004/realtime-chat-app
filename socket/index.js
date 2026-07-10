const chatController = require("../controllers/chat.controller");
const userController = require("../controllers/user.controller");

const registerUserEvents = require("./user.socket");
const registerChatEvents = require("./chat.socket");

module.exports = (io) =>{
    io.on("connection", (socket) =>{

        registerUserEvents(socket, io);
        registerChatEvents(socket, io);
        console.log("client connected");
    });
};