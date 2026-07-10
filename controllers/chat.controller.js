const chatService = require("../services/chat.service");
const userService = require("../services/user.service");

exports.handleChatMessage = (socket, io, data) => {
    chatService.sendMessage(socket, io, data);

};
exports.handleTyping = (socket, io) => {
    chatService.typing(socket,io);
};