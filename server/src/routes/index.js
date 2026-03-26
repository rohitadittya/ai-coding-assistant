import express from 'express';
import repoRoute from './repo.js';

const router = express.Router();

router.use('/assistant', repoRoute);

export default router;