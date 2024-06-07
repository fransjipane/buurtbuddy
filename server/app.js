import express from "express";
import morgan from "morgan";
import cors from "cors";
import buddyRouter from "./routes/buddy.js";
import berichtRouter from "./routes/bericht.js";
import afspraakRouter from "./routes/afspraak.js";

const app = express();

app.use(express.json());
app.use(morgan("combined"));
app.use(cors());


app.use("/api/v1/buddys", buddyRouter)
app.use("/api/v1/berichten", berichtRouter)
app.use("/api/v1/afspraken", afspraakRouter)

export { app }