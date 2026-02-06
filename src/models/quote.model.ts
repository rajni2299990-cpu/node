import mongoose, { Document, Schema } from 'mongoose';

export interface IQuote extends Document {
    text?: string;
    author?: string;
    imageUrl?: string;
    videoUrl?: string;
    audioUrl?: string;
    category: string;
    user: mongoose.Schema.Types.ObjectId;
    likes: mongoose.Schema.Types.ObjectId[];
    createdAt: Date;
}

const quoteSchema: Schema = new Schema(
    {
        text: { type: String },
        author: { type: String, default: 'Unknown' },
        imageUrl: { type: String },
        videoUrl: { type: String },
        audioUrl: { type: String },
        category: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Category' },
        user: { type: mongoose.Schema.Types.ObjectId, required: false, ref: 'User' },
        likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    },
    { timestamps: true }
);

const Quote = mongoose.model<IQuote>('Quote', quoteSchema);

export default Quote;
