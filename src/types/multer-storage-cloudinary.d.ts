declare module 'multer-storage-cloudinary' {
    import { StorageEngine } from 'multer';
    import { ConfigOptions } from 'cloudinary';

    export class CloudinaryStorage implements StorageEngine {
        constructor(options: { cloudinary: any; params?: any });
        _handleFile(req: any, file: any, cb: any): void;
        _removeFile(req: any, file: any, cb: any): void;
    }
}
