import express from "express";
import { getBuddys } from '../controllers/buddy.js';
/* import ... from '../middleware/buddyValidator.js';
 */
const buddyRouter = express.Router();

buddyRouter.route("/")
        .get(getBuddys);
        /* .post(addBuddy) */

export default buddyRouter;