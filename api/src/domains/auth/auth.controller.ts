import type { Request, Response } from "express";

import { authService } from "./auth.service";

class AuthController {
    async register(req: Request, res: Response) {
        try {
            const { email, senha } = req.body;

            if (!email || !senha) {
                return res.status(400).json({
                    message: "Email e senha são obrigatórios."
                });
            }

            const usuario = await authService.register(email, senha);

            if (!usuario) {
                return res.status(409).json({
                    message: "Email já cadastrado."
                });
            }

            return res.status(201).json(usuario);
        } catch {
            return res.status(500).json({
                message: "Erro ao cadastrar usuário."
            });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, senha } = req.body;

            if (!email || !senha) {
                return res.status(400).json({
                    message: "Email e senha são obrigatórios."
                });
            }

            const resultado = await authService.login(email, senha);

            if (!resultado) {
                return res.status(401).json({
                    message: "Credenciais inválidas."
                });
            }

            res.cookie("token", resultado.token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 60 * 60 * 1000
            });

            return res.status(200).json({
                usuario: resultado.usuario
            });
        } catch {
            return res.status(500).json({
                message: "Erro ao realizar login."
            });
        }
    }

    async logout(req: Request, res: Response) {
        res.clearCookie("token");

        return res.status(200).json({
            message: "Logout realizado com sucesso."
        });
    }

    async me(req: Request, res: Response) {
        if (!req.user) {
            return res.status(401).json({
                message: "Não autenticado."
            });
        }

        return res.status(200).json({
            usuario: req.user
        });
    }
}

export const authController = new AuthController();