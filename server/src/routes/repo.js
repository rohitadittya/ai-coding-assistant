import express from 'express';
import { deleteRepo, getLLMAnswer, indexRepo } from '../controller/repo.js';

const router = express.Router();

router.post('/', indexRepo);
router.post('/ask', getLLMAnswer);
router.post('/delete-repo', deleteRepo);

export default router;