import { WebSocketServer } from "ws";
import express, { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
    console.log('User connected');
});


const app = express();

app.get("/", (req: Request, res: Response) => {
    res.send("chat app");
});

app.set('port', (process.env.PORT || 3000));

app.listen(process.env.PORT, () => console.log(`Server started on http://localhost:${process.env.PORT}`));