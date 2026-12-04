import multer from 'multer';

function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof multer.MulterError) {
        let message;
        switch (err.code) {
            case 'LIMIT_FILE_SIZE':
                message = 'A fájl mérete túl nagy';
                break;
            case 'LIMIT_FILE_COUNT':
                message = 'Túl sok fájl van kiválasztva';
                break;
            case 'LIMIT_UNEXPECTED_FILE':
                message = 'Túl sok fájl van kiválasztva vagy rossz a mezőnév';
                break;
            default:
                message = `Érvénytelen fájlfeltöltés (${err.code})`;
                break;
        }

        return res.status(400).json({ error: message, code: err.code });
    }

    if (err.code === 'INVALID_FILE_TYPE') {
        return res.status(400).json({ error: err.message });
    }

    const statusCode = err.statusCode || err.status;
    if (Number.isInteger(statusCode) && statusCode >= 400 && statusCode < 500) {
        return res.status(statusCode).json({ error: err.message || 'Érvénytelen kérés' });
    }

    console.error('Unhandled server error:', err);
    return res.status(500).json({ error: 'Belső szerverhiba' });
}

export default errorHandler;
