import express from 'express';
import {getAfspraken} from '../controllers/afspraak.js';
/* import ... from '../middleware/afspraakValidator.js';
 */
const afspraakRouter = express.Router();

afspraakRouter.route('/')
    .get(getAfspraken)
    .post()
export default afspraakRouter;