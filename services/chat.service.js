const userStore = require("../stores/user.store");
const messageStore = require("../stores/message.store");

exports.sendMessage = (socket, io, data) => {
  // console.log(socket.rooms);
  //Nếu có ai gửi Event tên send-message thì gọi hàm này.
  const username = userStore.getUser(socket.id);
  if (!username) {
    return;
  }
  const roomName = [...socket.rooms].find((room) => room !== socket.id);

  console.log("Nhận được tin nhắn mới");

  const messageData = {
    id: Date.now(),
    username: username,
    message: data.message,
    timestamp: Date.now(),
    edited: false,
  };
  messageStore.addMessage(roomName, messageData);
  // console.log(messageStore.getMessages(roomName));
  io.to(roomName).emit("chat-message", messageData); //phát lại cho tất cả client biết có sự kiện mới
};

exports.typing = (socket, io) => {
  const username = userStore.getUser(socket.id);
  if (!username) {
    return;
  }
  const roomName = [...socket.rooms].find((room) => room !== socket.id);
  socket.to(roomName).emit("typing", {
    username,
  });
};
