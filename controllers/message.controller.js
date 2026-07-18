const messageService = require("../services/message.service");

exports.handleEditMessage = (socket, io, data) => {
  console.log("Controller:", data);
  messageService.editMessage(socket, io, data);
};

exports.handleDeleteMessage = (socket, io, data) => {
  messageService.deleteMessage(socket, io, data);
};
