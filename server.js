// Required Modules
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

// App Initialization
const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/signup.html');
});

app.get('/index', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Socket.IO Handling
io.on('connection', (socket) => {
    console.log('🟢 A user connected');

    socket.on('chat message', (msg) => {
        console.log('💬 Message received: ' + msg);
        io.emit('chat message', msg); // Broadcast to all clients
    });

    socket.on('disconnect', () => {
        console.log('🔴 A user disconnected');
    });
});

// Start Server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
