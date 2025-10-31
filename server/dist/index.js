import { WebSocketServer } from "ws";
import express from "express";
import dotenv from "dotenv";
dotenv.config();
const wss = new WebSocketServer({ port: 8080 });
wss.on('connection', (ws) => {
    console.log('User connected');
});
const app = express();
app.get("/", (req, res) => {
    res.send("chat app");
});
app.listen(process.env.PORT, () => console.log(`Server started on http://localhost:${process.env.PORT}`));
