
const rooms = new Map();

exports.addRoom = (roomName) =>{
    rooms.set(roomName, new Set());
};
exports.removeRoom = (roomName) =>{
    rooms.delete(roomName);
};

exports.getRoom = (roomName) =>{
    return rooms.get(roomName);
}

exports.addMember = (roomName,socketId) =>{
    const members = exports.getRoom(roomName);
    members.add(socketId);
}

exports.removeMember = (roomName,socketId) =>{
    const members = exports.getRoom(roomName);
    members.delete(socketId);
}

exports.getMembers = (roomName) =>{
    const members = exports.getRoom(roomName);
    return [...members];
}