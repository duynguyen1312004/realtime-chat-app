const chatController = require("../controllers/chat.controller");
const userController = require("../controllers/user.controller");

const registerChatEvents = (socket,io) =>{

        socket.on("typing", () =>{
            chatController.handleTyping(socket,io);
        });

        socket.on("chat-message",(data) =>{
            chatController.handleChatMessage(socket,io,data);
        });
}

module.exports = registerChatEvents;