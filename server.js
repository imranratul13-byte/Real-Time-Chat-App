
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

// Socket.IO configuration
const io = new Server(server, {
    cors: {
        origin: [
            "https://imranratul13-byte.github.io",
            "http://localhost:3000"
        ],
        methods: ["GET", "POST"]
    }
});

// Health check
app.get('/', (req, res) => {
    res.json({
        status: "Online",
        message: "Real-Time Chat Server is running!"
    });
});

// Chat connection
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('chat message', (msg) => {
        if (typeof msg !== 'string') return;

        const cleanMessage = msg.trim().slice(0, 1000);

        if (cleanMessage) {
            io.emit('chat message', cleanMessage);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Start server
const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
