import db from "../db";
import { CheerElement } from "../types";

const rowToElement = (row: any): CheerElement => ({
  ...row,
  photos: JSON.parse(row.photos || "[]"),
  videos: JSON.parse(row.videos || "[]"),
});

export const getAll = (): CheerElement[] => {
  const rows = db.prepare("SELECT * FROM elements").all();
  return rows.map(rowToElement);
};

export const getById = (id: string): CheerElement | undefined => {
  const row = db.prepare("SELECT * FROM elements WHERE id = ?").get(id);
  return row ? rowToElement(row) : undefined;
};

export const create = (data: Omit<CheerElement, "id">): CheerElement => {
  const id = Date.now().toString();
  const element: CheerElement = { id, ...data };
  db.prepare(
    `
    INSERT INTO elements (id, title, englishTitle, level, category, descriptionFlyer, descriptionBase, safety, videoUrl, videos, photos, mainPhoto)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,
  ).run(
    element.id,
    element.title,
    element.englishTitle,
    element.level,
    element.category,
    element.descriptionFlyer,
    element.descriptionBase,
    element.safety,
    element.videoUrl || null,
    JSON.stringify(element.videos || []),
    JSON.stringify(element.photos || []),
    element.mainPhoto || null,
  );
  return element;
};

export const update = (
  id: string,
  data: Partial<CheerElement>,
): CheerElement | undefined => {
  const existing = getById(id);
  if (!existing) return undefined;
  const updated = { ...existing, ...data };
  db.prepare(
    `
    UPDATE elements SET
      title = ?, englishTitle = ?, level = ?, category = ?,
      descriptionFlyer = ?, descriptionBase = ?, safety = ?,
      videoUrl = ?, videos = ?, photos = ?, mainPhoto = ?
    WHERE id = ?
  `,
  ).run(
    updated.title,
    updated.englishTitle,
    updated.level,
    updated.category,
    updated.descriptionFlyer,
    updated.descriptionBase,
    updated.safety,
    updated.videoUrl || null,
    JSON.stringify(updated.videos || []),
    JSON.stringify(updated.photos || []),
    updated.mainPhoto || null,
    id,
  );
  return updated;
};

export const remove = (id: string): boolean => {
  const result = db.prepare("DELETE FROM elements WHERE id = ?").run(id);
  return result.changes > 0;
};
