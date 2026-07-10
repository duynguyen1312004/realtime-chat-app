const chatService = require("../services/chat.service");
const userService = require("../services/user.service");

exports.handleJoin = (socket, io, data) => {
    userService.join(socket, io, data);

};
exports.handleDisconnect = (socket, io,data) => {
    userService.disconnect(socket,io,data);
};