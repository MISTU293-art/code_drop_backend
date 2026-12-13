import express from 'express';
import { createMessage,getMessage } from '../controllers/message.controller.js';

const router = express.Router();
// /api/v1/create
router.post('/create',createMessage);
// /api/v1/get
router.post('/get',getMessage);

export default router;