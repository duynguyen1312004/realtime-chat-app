const messageController = require("../controllers/message.controller");
const registerMessageEvents = (socket, io) => {
  console.log("Register message events");
  socket.on("edit-message", (data) => {
    console.log("Đã nhận edit-message", data);
    messageController.handleEditMessage(socket, io, data);
  });
};

module.exports = registerMessageEvents;
