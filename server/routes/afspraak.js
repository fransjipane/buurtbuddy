import express from 'express';
import {getAfspraken} from '../controllers/afspraak.js';
import { addAfspraak } from '../controllers/afspraak.js';
import { afspraakValidator } from '../middleware/afspraakValidator.js';

const afspraakRouter = express.Router();

afspraakRouter.route('/')
    .get(getAfspraken)
    .post(afspraakValidator, addAfspraak)
export default afspraakRouter;