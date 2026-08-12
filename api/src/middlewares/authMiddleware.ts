import type { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/token";

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Não autenticado."
            });
        }

        const payload = verifyToken(token);

        req.user = {
            id: payload.id,
            email: payload.email
        };

        next();
    } catch {
        return res.status(401).json({
            message: "Token inválido ou expirado."
        });
    }
}