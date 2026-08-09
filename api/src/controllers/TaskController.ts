import type { Request, Response } from "express";
import { taskService } from "../services/TaskService";

class TaskController {
    async create(req: Request, res: Response) {
        try {
            const { title } = req.body;
            const task = await taskService.create(title);

            return res.status(201).json(task);
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao criar tarefa."
            });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const completed = req.query.completed;

            if (completed === undefined) {
                return res.json(await taskService.getAll());
            }

            if (completed !== "true" && completed !== "false") {
                return res.status(400).json({
                    message: "O parâmetro 'completed' deve ser 'true' ou 'false'."
                });
            }

            return res.json(
                await taskService.getAll(completed === "true")
            );
        } catch {
            return res.status(500).json({
                message: "Erro ao listar tarefas."
            });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const task = await taskService.getById(id);

            if (!task) {
                return res.status(404).json({
                    message: "Task não encontrada."
                });
            }

            return res.json(task);
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao buscar tarefa."
            });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const { title, completed } = req.body;
            const task = await taskService.update(id, title, completed);

            if (!task) {
                return res.status(404).json({
                    message: "Task não encontrada."
                });
            }

            return res.json(task);
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao atualizar tarefa."
            });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const deleted = await taskService.delete(id);

            if (!deleted) {
                return res.status(404).json({
                    message: "Task não encontrada."
                });
            }

            return res.sendStatus(204);
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao deletar tarefa."
            });
        }
    }
}

export const taskController = new TaskController();