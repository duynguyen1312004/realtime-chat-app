
const users = new Map();


exports.addUser =  (socketId,username)=>{
    users.set(socketId,username);
}

exports.getUser = (socketId) =>{
   return users.get(socketId);
}

exports.removeUser = (socketId) =>{
    users.delete(socketId);
}

exports.getOnlineUsers = () =>{
    return [...users.values()];
}