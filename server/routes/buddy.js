import express from "express";
import { getBuddys } from '../controllers/buddy.js';
import { getBuddy } from '../controllers/buddy.js';
import { addBuddy } from "../controllers/buddy.js";
import { deleteBuddy } from "../controllers/buddy.js";
/* import ... from '../middleware/buddyValidator.js'; */

const buddyRouter = express.Router();

buddyRouter.route("/")
        .get(getBuddys)
        .post(addBuddy)


buddyRouter.route("/:id")
        .get(getBuddy)
        .delete(deleteBuddy)
export default buddyRouter;