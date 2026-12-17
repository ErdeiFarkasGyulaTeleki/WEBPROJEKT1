import '../models/photoModel.js';

const photoController = {
    async getAll(req, res) {
        try {
            const photos = await PhotoModel.getAll();
            res.json(photos);
        } catch (error) {
            res.status(500).json({ error: 'Sikertelen kép lekérdezés' });
        }
    },

    async create(req, res) {
        try {
            const userId = 1;

            if (!req.body.user_id || !req.body.title || !req.body.image_path) {
                return res.status(400).json({ error: 'Hiányzó kötelező mezők' });
            }

            const photo = await PhotoModel.create({
                user_id: userId,
                title: req.body.title,
                description: req.body.description || null,
                image_path: req.body.image_path
            });

            res.status(201).json(photo);
        } catch (error) {
            res.status(500).json({ error: 'Sikertelen kép létrehozása' });
        }
    }
}