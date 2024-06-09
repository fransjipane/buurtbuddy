import express from "express";
import { getBerichten } from "../controllers/bericht.js";
import { addBericht } from "../controllers/bericht.js";
import { berichtValidator } from "../middleware/berichtValidator.js";

const berichtRouter = express.Router();

berichtRouter.route("/")
.get(getBerichten)
.post(berichtValidator,addBericht);

export default berichtRouter;
