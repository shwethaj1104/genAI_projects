import { Router } from 'express';
import { HealthController } from '../controllers/healthController';

const router = Router();
const healthController = new HealthController();

export const setRoutes = (app: any) => {
    app.use('/', router);
    router.get('/health', healthController.getHealth.bind(healthController));
};