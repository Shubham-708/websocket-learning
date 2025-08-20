// import express from 'express';
// import { WebSocketServer } from 'ws';

// const app = express();

// const port = 8080;


// // sever bcz when we have to run the ws and http on same port 
// const server = app.listen(port,() => {
//     console.log(`Server is running on port ${port}`);
// })


// // we can pass diff port if we want to use diff port for ws and http  like server = port :3000;
// const wss = new WebSocketServer({ server });


// // here connection is an event 
// wss.on('connection', (ws) => {
//     console.log("this is ws console",ws)
//     ws.on('message', (message) => {
//         console.log(`Received message => ${message}`);
//         console.log("received data",message);
//         ws.send("hey buddy");
//     });
// })


import express from 'express';
import { WebSocketServer } from 'ws';

const app = express();
const port = 8080;
const server = app.listen(port,() => {
    console.log(`Server is running on port ${port}`);
})

const wss = new WebSocketServer({ server });

let clients = [];

wss.on('connection', (ws) => {
    console.log("new client connected");
    clients.push(ws);

    ws.on('message', (message) => {
        console.log(`Received: ${message}`);
        clients.forEach(client => {
            if (client !== ws && client.readyState === ws.OPEN) {
                client.send(message);
            }
        });
    });

    ws.on('close', () => {
        console.log("Client disconnected");
        clients = clients.filter(client => client !== ws);
    });
});

console.log('WebSocket server is running on ws://localhost:8080');

