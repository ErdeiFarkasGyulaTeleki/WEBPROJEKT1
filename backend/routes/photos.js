import express from 'express';
import PhotoController from '../controllers/photoController.js';
import { singleUpload } from '../middleware/singleUpload.js';

const router = express.Router();

router.get('/', PhotoController.getAll);
router.post('/',
    singleUpload('kep', {
        folder: 'uploads', prefix: 'photo_',
        maxSize: 5 * 1024 * 1024,
        allowMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
    }), PhotoController.create
);

export default router;