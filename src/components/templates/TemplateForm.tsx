"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { templateSchema, TemplateFormData } from "@/lib/validation/schemas";
import { createTemplate, updateTemplate } from "@/lib/api/templates";
import { Template } from "@/types";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ApiClientError } from "@/lib/api/client";
import { useState } from "react";

const PromptEditor = dynamic(
  () =>
    import("@/components/editor/PromptEditor").then((mod) => mod.PromptEditor),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[200px] rounded-lg border border-gray-300 bg-gray-50 p-3 animate-pulse" />
    ),
  },
);

const CATEGORIES = [
  { value: "reasoning", label: "Рассуждение" },
  { value: "classification", label: "Классификация" },
  { value: "generation", label: "Генерация" },
  { value: "persona", label: "Персона" },
  { value: "other", label: "Другое" },
];

interface TemplateFormProps {
  template?: Template;
  mode?: "create" | "edit";
}

export function TemplateForm({ template, mode = "create" }: TemplateFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TemplateFormData>({
    resolver: zodResolver(templateSchema),
    defaultValues: {
      title: template?.title || "",
      description: template?.description || "",
      content: template?.content || "",
      category: template?.category || "",
      tags: template?.tags?.join(", ") || "",
      isPublic: template?.isPublic ?? true,
    },
  });

  const onSubmit = async (data: TemplateFormData) => {
    setServerError("");
    try {
      if (mode === "edit" && template) {
        await updateTemplate(template.id, data);
      } else {
        await createTemplate(data);
      }
      router.push("/dashboard");
    } catch (error) {
      if (error instanceof ApiClientError) {
        setServerError(error.message);
      } else {
        setServerError("Произошла ошибка при сохранении");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label={mode === "edit" ? "Форма редактирования шаблона" : "Форма создания шаблона"}
      className="space-y-6"
    >
      {serverError && (
        <div
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
          role="alert"
          aria-live="polite"
        >
          {serverError}
        </div>
      )}

      <Input
        label="Название"
        required
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="space-y-1">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Описание
          <span className="text-red-500 ml-1" aria-hidden="true">*</span>
        </label>
        <textarea
          id="description"
          aria-invalid={errors.description ? "true" : "false"}
          aria-describedby={errors.description ? "description-error" : undefined}
          className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            errors.description ? "border-red-500" : "border-gray-300"
          }`}
          rows={3}
          {...register("description")}
        />
        {errors.description && (
          <p id="description-error" className="text-xs text-red-600" role="alert">
            {errors.description.message}
          </p>
        )}
      </div>

      <Controller
        name="content"
        control={control}
        render={({ field }) => (
          <PromptEditor
            value={field.value}
            onChange={field.onChange}
            error={errors.content?.message}
          />
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">
            Категория
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <select
            id="category"
            aria-invalid={errors.category ? "true" : "false"}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              errors.category ? "border-red-500" : "border-gray-300"
            }`}
            {...register("category")}
          >
            <option value="">Выберите категорию</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-xs text-red-600" role="alert">
              {errors.category.message}
            </p>
          )}
        </div>

        <Input
          label="Теги"
          hint="Через запятую"
          error={errors.tags?.message}
          {...register("tags")}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="isPublic"
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          {...register("isPublic")}
        />
        <label htmlFor="isPublic" className="text-sm text-gray-700">
          Опубликовать шаблон для всех пользователей
        </label>
      </div>

      <div className="flex gap-3">
        <Button type="submit" isLoading={isSubmitting}>
          {mode === "edit" ? "Сохранить" : "Создать шаблон"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
        >
          Отмена
        </Button>
      </div>
    </form>
  );
}
