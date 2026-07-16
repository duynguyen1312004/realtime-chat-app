
const registerUserEvents = require("./user.socket");
const registerChatEvents = require("./chat.socket");
const registerRoomEvents = require("./room.socket");

module.exports = (io) =>{
    io.on("connection", (socket) =>{

        registerUserEvents(socket, io);
        registerChatEvents(socket, io);
        registerRoomEvents(socket, io);

        console.log("client connected");
    });
};