const WebSocket = require("ws");

const server = new WebSocket.Server({ port: 8080 })

server.on('connection', (ws) => {
    console.log('connected');

    ws.on('message', (msg) => {
        const { type, data } = JSON.parse(msg);

        switch (type) {
            case 'PREPARE':
                if (server.clients.size == 2){
                    ws.send(JSON.stringify({
                        type: 'START'
                    }))
                }
                ws.send(JSON.stringify({
                        type: 'PENDING',
                        data: {
                            player: server.clients.size % 2 === 0 ? 'even' : 'odd'
                        }
                    }))
                break;
            case 'INCREMENT':
                server.clients.forEach((socket) => {
                    socket.send(JSON.stringify({
                        type: 'UPDATE',
                        data
                    }));
                })
                break;
            default:
                break;
        }
    })

});

