import express from 'express';
import photoController from '../controllers/photoController.js';
import { singleUpload } from '../middleware/singleUpload.js';

const router = express.Router();

router.get('/', photoController.getAll);
router.post('/',
    singleUpload('kep', {
        folder: 'uploads', prefix: 'photo_',
        maxSize: 5 * 1024 * 1024,
        allowMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
    }), photoController.create
);

export default router;