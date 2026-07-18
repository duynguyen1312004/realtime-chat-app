//lưu lại lịch sử tin nhắn

const messages = {};
exports.addMessage = (roomName, messageData) => {
  if (!roomName) {
    return;
  }
  if (!messageData) {
    return;
  }

  //kiểm tra nếu thiếu mảng thì tạo mảng. mà thật ra không cần dùng if
  if (!messages[roomName]) {
    messages[roomName] = [];
  }
  messages[roomName].push(messageData);
};

exports.getMessages = (roomName) => {
  if (!messages[roomName]) {
    messages[roomName] = [];
  }
  return messages[roomName] || [];
};

exports.clearMessages = (roomName) => {};

exports.updateMessage = (roomName, messageId, newMessage) => {
  if (!roomName) {
    return null;
  }
  const message = exports.getMessageById(roomName, messageId);
  if (!message) {
    return null;
  }
  message.message = newMessage;
  message.edited = true;
  return message;
};

exports.getMessageById = (roomName, messageId) => {
  if (!roomName) {
    return null;
  }
  if (!messages[roomName]) {
    return null;
  }
  const roomMessages = messages[roomName];

  const message = roomMessages.find(
    (t) => t.id.toString() === messageId.toString(),
  );
  if (!message) {
    return null;
  }
  return message;
};

exports.getMessageIndex = (roomName, messageId) => {
  if (!roomName) {
    return null;
  }
  if (!messages[roomName]) {
    return null;
  }
  const roomMessages = messages[roomName];

  const messageIndex = roomMessages.findIndex(
    (t) => t.id.toString() === messageId.toString(),
  );
  if (messageIndex == -1) {
    return null;
  }
  return messageIndex;
};

exports.deleteMessage = (roomName, messageId) => {
  if (!roomName) {
    return null;
  }
  const messageIndex = exports.getMessageIndex(roomName, messageId);
  if (messageIndex === null) {
    return null;
  }
  if (!messages[roomName]) {
    return null;
  }
  const roomMessages = messages[roomName];
  const messagesCurrent = roomMessages.splice(messageIndex, 1);

  return messagesCurrent[0];
};
