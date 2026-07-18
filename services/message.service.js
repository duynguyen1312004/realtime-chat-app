const userStore = require("../stores/user.store");
const roomStore = require("../stores/room.store");
const messageStore = require("../stores/message.store");

exports.editMessage = (socket, io, data) => {
  console.log("Service:", data);
  // Lấy dữ liệu client gửi lên
  const { messageId, message: newMessage } = data;

  // Kiểm tra dữ liệu đầu vào
  if (!messageId) {
    return;
  }
  if (!newMessage) {
    return;
  }
  // Lấy tên phòng hiện tại từ socket
  // (socket.rooms gồm socket.id và roomName)
  const roomName = [...socket.rooms].find((room) => room !== socket.id);

  if (!roomName) {
    return;
  }
  // Lấy username của người đang gửi yêu cầu
  const currentUsername = userStore.getUser(socket.id);

  if (!currentUsername) {
    return;
  }

  // Tìm tin nhắn cần sửa trong Store
  const message = messageStore.getMessageById(roomName, messageId);

  // Không tìm thấy tin nhắn
  if (!message) {
    return;
  }

  // Chỉ chủ sở hữu tin nhắn mới được phép sửa
  if (currentUsername !== message.username) {
    return;
  }

  // Cập nhật nội dung tin nhắn
  const updatedMessage = messageStore.updateMessage(
    roomName,
    messageId,
    newMessage,
  );
  console.log("Updated:", updatedMessage);
  console.log("Emit message-updated");

  // Thông báo cho tất cả client trong phòng
  // để cập nhật giao diện realtime
  io.to(roomName).emit("message-updated", updatedMessage);
};

exports.deleteMessage = (socket, io, data) => {
  // Lấy dữ liệu client gửi lên
  const { messageId } = data;

  // Kiểm tra dữ liệu đầu vào
  if (!messageId) {
    return;
  }
  // Lấy tên phòng hiện tại từ socket
  // (socket.rooms gồm socket.id và roomName)
  const roomName = [...socket.rooms].find((room) => room !== socket.id);

  if (!roomName) {
    return;
  }
  // Lấy username của người đang gửi yêu cầu
  const currentUsername = userStore.getUser(socket.id);

  if (!currentUsername) {
    return;
  }

  // Tìm tin nhắn cần xóa trong Store
  const message = messageStore.getMessageById(roomName, messageId);

  // Không tìm thấy tin nhắn
  if (!message) {
    return;
  }
  // Chỉ chủ sở hữu tin nhắn mới được phép xóa
  if (currentUsername !== message.username) {
    return;
  }

  // xóa nội dung khỏi store
  const deletedMessage = messageStore.deleteMessage(roomName, messageId);
  if (!deletedMessage) {
    return;
  }

  // Thông báo cho tất cả client trong phòng
  // để cập nhật giao diện realtime
  io.to(roomName).emit("message-deleted", {
    messageId: deletedMessage.id,
  });
};
