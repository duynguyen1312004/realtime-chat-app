const registerUserEvents = require("./user.socket");
const registerChatEvents = require("./chat.socket");
const registerRoomEvents = require("./room.socket");
const registerMessageEvents = require("./message.socket");

module.exports = (io) => {
  io.on("connection", (socket) => {
    registerUserEvents(socket, io);
    registerChatEvents(socket, io);
    registerRoomEvents(socket, io);
    registerMessageEvents(socket, io);

    console.log("client connected");
  });
};
