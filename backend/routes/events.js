import express from "express";
import { addClient, removeClient, getClientCount } from "../sse.js";
import { broadcast } from "../sse.js";

const router = express.Router();

router.get("/", (req, res) => {

    // Set headers for SSE
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Flush the headers to establish the SSE connection it sends the headers to the client 
    // immediately, allowing the client to start receiving events without waiting for 
    // the entire response to be sent. 
    // This is important for real-time applications where you want to push updates 
    // to the client as soon as they are available.
    res.flushHeaders();

    // Add the client to the set of active clients
    addClient(res);

    console.log("SSE client connected");// Send an initial message to the client
    console.log(`Current number of connected clients: ${getClientCount()}`);

    res.write(`data: ${JSON.stringify({type: "connected"})}\n\n`); // Send the message as a JSON string

    const heartbeat = setInterval(() => {
        res.write(": heartbeat\n\n");
    }, 30000);
    const interval = setInterval(() => {

        res.write(`data: ${JSON.stringify({type: "periodic"})}\n\n`); // Send the message as a JSON string

    }, 3000); // Send a message every 3 seconds
    
    // Remove the client when they disconnect
    res.on("close", () => {
        clearInterval(heartbeat);
        removeClient(res); // Remove the client from the set of active clients
        console.log("SSE client disconnected");
        console.log(`Current number of connected clients: ${getClientCount()}`);
    });

    // Remove the client when they error
    res.on("error", () => {
        removeClient(res); // Remove the client from the set of active clients
        console.log("SSE client error");
        console.log(`Current number of connected clients: ${getClientCount()}`);
    });

});


export default router;