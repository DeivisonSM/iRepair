import bcrypt from "bcrypt";

import { prisma } from "../../config/prismaClient";
import { generateToken } from "../../utils/token";

const SALT_ROUNDS = 10;

class AuthService {
    async register(email: string, senha: string) {
        const usuarioExistente = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (usuarioExistente) {
            return null;
        }

        const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

        const usuario = await prisma.user.create({
            data: {
                email,
                senha: senhaHash
            },
            select: {
                id: true,
                email: true,
                createdAt: true
            }
        });

        return usuario;
    }

    async login(email: string, senha: string) {
        const usuario = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!usuario) {
            return null;
        }

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return null;
        }

        const token = generateToken({
            id: usuario.id,
            email: usuario.email
        });

        return {
            token,
            usuario: {
                id: usuario.id,
                email: usuario.email
            }
        };
    }
}

export const authService = new AuthService();