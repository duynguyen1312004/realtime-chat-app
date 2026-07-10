const chatController = require("../controllers/chat.controller");
const userController = require("../controllers/user.controller");

const registerUserEvents = (socket, io) => {
  socket.on("join", (data) => {
    userController.handleJoin(socket, io, data);
  });

  socket.on("disconnect", () => {
    userController.handleDisconnect(socket, io);
  });
};

module.exports = registerUserEvents;