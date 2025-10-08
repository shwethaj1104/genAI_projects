import { Request, Response } from "express";
export class HealthController {
    public getHealth(req: Request, res: Response): void {
        res.send("Health of endpoint is good!");
    }
}