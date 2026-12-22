import express from 'express';
import { chatController } from '../controllers/chatController';
import { productController } from '../controllers/productController';
import { reviewController } from '../controllers/reviewController';
import { settingsController } from '../controllers/settingsController';

const router = express.Router();

router.post('/api/chat', chatController.sendMessage);

router.get('/api/products', productController.getProducts);

router.get('/api/products/:id', productController.getProduct);

router.get('/api/products/:id/reviews', reviewController.getReviews);

router.post('/api/products/:id/reviews/summarize', reviewController.summarizeReviews);

router.get('/api/settings/ai-keys', settingsController.getStatus);

router.put('/api/settings/ai-keys', settingsController.requireLocal, settingsController.saveKeys);

export default router;
