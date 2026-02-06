import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req: any, file: any) => {
        return {
            folder: 'quotes-app',
            resource_type: 'auto', // Auto-detect image or video
            allowed_formats: ['jpg', 'png', 'jpeg', 'mp4', 'mov', 'mp3', 'wav', 'm4a'],
        };
    },
});

const upload = multer({ storage });

export default upload;
