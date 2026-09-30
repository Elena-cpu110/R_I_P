import { api } from "./client";
import { Template } from "@/types";
import { TemplateFormData } from "@/lib/validation/schemas";
import { getStoredUser } from "./auth";

export async function getTemplates(): Promise<Template[]> {
  return api.get<Template[]>("/templates");
}

export async function getPublicTemplates(): Promise<Template[]> {
  const templates = await getTemplates();
  return templates.filter((t) => t.isPublic);
}

export async function getTemplate(id: string): Promise<Template> {
  return api.get<Template>(`/templates/${id}`);
}

export async function getUserTemplates(userId: string): Promise<Template[]> {
  const templates = await getTemplates();
  return templates.filter((t) => t.authorId === userId);
}

export async function createTemplate(data: TemplateFormData): Promise<Template> {
  const user = getStoredUser();
  if (!user) {
    throw new Error("Необходима авторизация для создания шаблона");
  }

  const tags = data.tags
    ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  return api.post<Template>("/templates", {
    ...data,
    tags,
    authorId: user.id,
    authorName: user.name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

export async function updateTemplate(
  id: string,
  data: TemplateFormData,
): Promise<Template> {
  const tags = data.tags
    ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  // PATCH — чтобы не затереть authorId/authorName/createdAt (PUT у json-server заменяет весь ресурс)
  return api.patch<Template>(`/templates/${id}`, {
    ...data,
    tags,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteTemplate(id: string): Promise<void> {
  await api.delete(`/templates/${id}`);
}
