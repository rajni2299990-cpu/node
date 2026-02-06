import express from 'express';
import {
    getQuotes,
    getQuoteById,
    createQuote,
    deleteQuote,
    likeQuote,
} from '../controllers/quote.controller';
import { protect, admin } from '../middleware/auth.middleware';
import upload from '../middleware/upload.middleware';

const router = express.Router();

router.route('/')
    .get(getQuotes)
    .post(upload.fields([
        { name: 'image', maxCount: 1 },
        { name: 'video', maxCount: 1 },
        { name: 'audio', maxCount: 1 }
    ]), createQuote);

router.route('/:id')
    .get(getQuoteById)
    .delete(deleteQuote);

router.route('/:id/like').post(protect, likeQuote);

export default router;
