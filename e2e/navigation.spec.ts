import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("homepage loads with correct title and navigation", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/PromptLab/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("промпт-инжениринг");
  });

  test("navigates to techniques page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Изучить техники" }).click();
    await expect(page).toHaveURL("/techniques");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Техники");
  });

  test("navigates to templates page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Смотреть шаблоны" }).click();
    await expect(page).toHaveURL("/templates");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Каталог");
  });

  test("skip link focuses main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Перейти к содержимому" });
    await expect(skipLink).toBeFocused();
  });
});

test.describe("Authentication", () => {
  test("login page renders form", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("form", { name: "Форма входа" })).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Пароль")).toBeVisible();
  });

  test("shows validation errors on empty login", async ({ page }) => {
    await page.goto("/login");
    await page.getByRole("button", { name: "Войти" }).click();
    await expect(page.getByText("Email обязателен")).toBeVisible();
  });

  test("login with demo credentials", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("demo@example.com");
    await page.getByLabel("Пароль").fill("demo123");
    await page.getByRole("button", { name: "Войти" }).click();
    await expect(page).toHaveURL("/dashboard");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Личный кабинет");
  });
});

test.describe("Templates", () => {
  test("displays public templates", async ({ page }) => {
    await page.goto("/templates");
    await expect(page.getByText("Chain-of-Thought промпт")).toBeVisible();
  });

  test("search filters templates", async ({ page }) => {
    await page.goto("/templates");
    await page.getByRole("searchbox").fill("Few-Shot");
    await expect(page.getByText("Few-Shot классификация")).toBeVisible();
    await expect(page.getByText("Chain-of-Thought промпт")).not.toBeVisible();
  });
});
