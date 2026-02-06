import { Request, Response } from 'express';
import Quote from '../models/quote.model';
import Category from '../models/category.model';

// @desc    Get counts for dashboard
// @route   GET /api/dashboard/stats
export const getStats = async (req: Request, res: Response) => {
    try {
        const [quotesCount, categoriesCount] = await Promise.all([
            Quote.countDocuments({}),
            Category.countDocuments({})
        ]);
        res.json({ quotes: quotesCount, categories: categoriesCount });
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
