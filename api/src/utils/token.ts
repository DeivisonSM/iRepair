import jwt from "jsonwebtoken";

interface TokenPayload {
    id: number;
    email: string;
}

export function generateToken(payload: TokenPayload): string {
    const expiresIn = process.env.JWT_EXPIRES_IN || "1h";

    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: expiresIn as jwt.SignOptions["expiresIn"],
    });
}

export function verifyToken(token: string): TokenPayload {
    return jwt.verify(
        token,
        process.env.JWT_SECRET
    ) as TokenPayload;
}