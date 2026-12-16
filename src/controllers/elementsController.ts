import { Request, Response, NextFunction } from "express";
import * as service from "../services/elementsService";
interface IdParams {
  id: string;
}

export const getAll = (req: Request, res: Response) => {
  res.json(service.getAll());
};

export const getById = (req: Request<IdParams>, res: Response) => {
  const element = service.getById(req.params.id);
  if (!element) return res.status(404).json({ error: "Элемент не найден" });
  res.json(element);
};

export const create = (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      title,
      englishTitle,
      level,
      category,
      descriptionFlyer,
      descriptionBase,
      safety,
      videoUrl,
      videos,
      photos,
      mainPhoto,
    } = req.body;
    if (
      !title ||
      !englishTitle ||
      !level ||
      !category ||
      !descriptionFlyer ||
      !descriptionBase ||
      !safety
    ) {
      return res.status(400).json({ error: "Заполните все обязательные поля" });
    }
    const element = service.create({
      title,
      englishTitle,
      level,
      category,
      descriptionFlyer,
      descriptionBase,
      safety,
      videoUrl,
      videos: videos || [],
      photos: photos || [],
      mainPhoto,
    });
    res.status(201).json(element);
  } catch (e) {
    next(e);
  }
};

export const update = (req: Request<IdParams>, res: Response) => {
  const element = service.update(req.params.id, req.body);
  if (!element) return res.status(404).json({ error: "Элемент не найден" });
  res.json(element);
};

export const remove = (req: Request<IdParams>, res: Response) => {
  const ok = service.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: "Элемент не найден" });
  res.status(204).send();
};
