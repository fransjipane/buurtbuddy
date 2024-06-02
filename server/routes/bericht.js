import express from "express";
import { getBerichten } from "../controllers/bericht.js";
/* import ... from '../middleware/berichtValidator.js';
 */
const berichtRouter = express.Router();

berichtRouter.route("/")
.get(getBerichten)
.post();

export default berichtRouter;
