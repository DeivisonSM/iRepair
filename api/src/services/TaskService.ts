import { prisma } from "../config/prismaClient";

class TaskService {
    async create(title: string) {
        return await prisma.task.create({
            data: {
                title
            }
        });
    }

    async getAll(completed?: boolean) {
        if (completed === undefined) {
            return await prisma.task.findMany();
        }

        return await prisma.task.findMany({
            where: {
                completed
            }
        });
    }

    async getById(id: number) {
        return await prisma.task.findUnique({
            where: {
                id
            }
        });
    }

    async update(id: number, title?: string, completed?: boolean) {
        const task = await this.getById(id);

        if (!task) {
            return null;
        }

        return await prisma.task.update({
            where: {
                id
            },
            data: {
                title,
                completed
            }
        });
    }

    async delete(id: number) {
        const task = await this.getById(id);

        if (!task) {
            return false;
        }

        await prisma.task.delete({
            where: {
                id
            }
        });

        return true;
    }
}

export const taskService = new TaskService();