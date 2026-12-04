// Egy kép feltöltése egy mezőből 
import { createMulterConfig } from './multerConfig.js';

export function singleUpload(fieldName, options = {}) {
    const upload = createMulterConfig(options);

    return function (req, res, next) {
        upload.single(fieldName)(req, res, function (err) {
            if (err) {
                return next(err);
            }

            return next();
        });
    };
}

/* Használat:
router.post(
    '/reg',
    singleUpload('profilkep', {
        folder: 'images',
        prefix: 'profil',
        maxSize: 2 * 1024 * 1024,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
    }),
    userController.create
);
*/
