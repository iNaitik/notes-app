const clients = new Set();

export function addClient(res) {
    clients.add(res);
}

export function removeClient(res) {
    clients.delete(res);
}

export function broadcast(message) {
    for (const client of clients) {
        client.write(`data: ${JSON.stringify(message)}\n\n`);
    }
}

export function getClientCount() {
    return clients.size;
}