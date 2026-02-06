
import * as mongoose from 'mongoose';
import { Request, Response } from 'express';
import Quote, { IQuote } from '../models/quote.model';

// @desc    Get all quotes
// @route   GET /api/quotes
// @access  Public
export const getQuotes = async (req: any, res: Response) => {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;

    let query: any = {};
    if (req.query.category) {
        if (mongoose.Types.ObjectId.isValid(req.query.category as string)) {
            query.category = new mongoose.Types.ObjectId(req.query.category as string);
        } else {
            query.category = req.query.category;
        }
    }

    try {
        const count = await Quote.countDocuments(query);
        const quotes = await Quote.find(query)
            .populate('category')
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .sort({ createdAt: -1 });

        res.json({ quotes, page, pages: Math.ceil(count / pageSize) });
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

// @desc    Get single quote
// @route   GET /api/quotes/:id
// @access  Public
export const getQuoteById = async (req: Request, res: Response) => {
    try {
        const quote = await Quote.findById(req.params.id).populate('category');

        if (quote) {
            res.json(quote);
        } else {
            res.status(404).json({ message: 'Quote not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

// @desc    Create a quote
// @route   POST /api/quotes
// @access  Private/Admin
export const createQuote = async (req: any, res: Response) => {
    const { text, author, category } = req.body;

    // Logic to handle file uploads from req.file (Multer)
    // If Cloudinary is used, req.file.path contains the URL
    const files = req.files as { [fieldname: string]: any[] };
    let imageUrl = req.body.imageUrl || '';
    let videoUrl = req.body.videoUrl || '';
    let audioUrl = req.body.audioUrl || '';

    if (files) {
        if (files.image && files.image.length > 0) {
            imageUrl = files.image[0].path;
        }
        if (files.video && files.video.length > 0) {
            videoUrl = files.video[0].path;
        }
        if (files.audio && files.audio.length > 0) {
            audioUrl = files.audio[0].path;
        }
    }

    try {
        const quote = new Quote({
            text,
            author,
            imageUrl,
            videoUrl,
            audioUrl,
            category,
            user: req.user?._id || req.body.userId, // Admin might be posting from panel
        });

        const createdQuote = await quote.save();
        res.status(201).json(createdQuote);
    } catch (error) {
        res.status(400).json({ message: (error as Error).message });
    }
};

// @desc    Delete a quote
// @route   DELETE /api/quotes/:id
// @access  Private/Admin
export const deleteQuote = async (req: Request, res: Response) => {
    try {
        const quote = await Quote.findById(req.params.id);

        if (quote) {
            await quote.deleteOne();
            res.json({ message: 'Quote removed' });
        } else {
            res.status(404).json({ message: 'Quote not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

// @desc    Like a quote
// @route   POST /api/quotes/:id/like
// @access  Private
export const likeQuote = async (req: any, res: Response) => {
    try {
        const quote = await Quote.findById(req.params.id);

        if (quote) {
            if (quote.likes.includes(req.user._id)) {
                // Unlike
                quote.likes = quote.likes.filter((id) => id.toString() !== req.user._id.toString());
            } else {
                // Like
                quote.likes.push(req.user._id);
            }
            await quote.save();
            res.json(quote);
        } else {
            res.status(404).json({ message: 'Quote not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
}
