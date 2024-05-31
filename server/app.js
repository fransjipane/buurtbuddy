import express from "express";
import morgan from "morgan";
import cors from "cors";
import buddyRouter from "./routes/buddy.js";

const app = express();

app.use(cors());
app.use(morgan("combined"));
app.use(express.json());

app.use("/api/v1/buddys", buddyRouter)

export { app }