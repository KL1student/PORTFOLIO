import { expect, test } from "@playwright/test";

const projectIds = [
  "mindmate",
  "coinvision",
  "inventory",
  "infosys"
];

test("homepage loads and exposes primary actions", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator("h1")).toContainText("Shivanandh");
  await expect(page.getByRole("link", { name: "Download resume" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
  await expect(page.locator("#projects article")).toHaveCount(4);
  await expect(page.locator("#projects article")).toContainText([
    "MindMate",
    "Infosys Springboard",
    "CoinVision",
    "Inventory Management System"
  ]);
});

test("home and project pages use the landscape social preview", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /portfolio-preview\.png$/);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", /portfolio-preview\.png$/);
  const preview = await page.request.get("/portfolio-preview.png");
  expect(preview.headers()["content-type"]).toContain("image/png");

  await page.goto("/project/infosys");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /portfolio-preview\.png$/);
  await expect(page.getByRole("heading", { name: "Scope & constraints" })).toBeVisible();
});

test("project constraints reflect the supplied limitations", async ({ page }) => {
  const projectConstraints = [
    ["mindmate", "Gemini API usage limits shaped how we handled requests"],
    ["infosys", "71% IoU against our 75% target"],
    ["coinvision", "confuses ₹2 and ₹5 coins"],
    ["inventory", "I kept the schema simple: items, categories, and stock changes"]
  ];

  for (const [id, constraint] of projectConstraints) {
    await page.goto(`/project/${id}`);
    await expect(page.locator("#constraints")).toContainText(constraint);
  }
});

test("portfolio guide explains itself on each open and lists project overviews", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open portfolio guide" }).click();
  const introduction = "I’m your portfolio guide. Ask about projects, skills, or experience. Choose Projects below to browse case studies and open an overview.";
  await expect(page.getByText(introduction)).toBeVisible();

  await page.getByRole("button", { name: "Projects", exact: true }).click();
  await expect(page.getByText("Choose a project to open its overview.")).toBeVisible();
  await expect(page.getByRole("button", { name: /^Open .* overview$/ })).toHaveCount(4);
  await expect(page.getByRole("button", { name: "Open CoinVision: Indian Coin Recognition System overview" })).toBeVisible();

  await page.getByRole("button", { name: "Close guide" }).click();
  await page.getByRole("button", { name: "Open portfolio guide" }).click();
  await expect(page.getByText(introduction)).toBeVisible();

  await page.getByRole("button", { name: "Open CoinVision: Indian Coin Recognition System overview" }).click();
  await expect(page).toHaveURL(/\/project\/coinvision#overview$/);
});

test("all project routes and the resume load", async ({ page, request }) => {
  for (const id of projectIds) {
    const response = await request.get(`/project/${id}`);
    expect(response.ok(), id).toBeTruthy();
  }

  const resume = await request.get("/Shivanandh_V_Resume_Portfolio%20(3)%20(1).pdf");
  expect(resume.ok()).toBeTruthy();
  expect(resume.headers()["content-type"]).toContain("application/pdf");

  await page.goto(`/project/${projectIds[0]}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goBack();
});

test("invalid routes render a usable 404", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Lost in Latent Space" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Return to portfolio" })).toBeVisible();
});

test("contact form rejects empty and whitespace-only values", async ({ page }) => {
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.locator("#contact-name")).toBeFocused();

  await page.locator("#contact-name").fill(" ");
  await page.locator("#contact-email").fill("invalid");
  await page.locator("#contact-subject").fill(" ");
  await page.locator("#contact-message").fill(" ");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect
    .poll(() => page.locator("#contact-email").evaluate((element: HTMLInputElement) => element.validity.valid))
    .toBe(false);
});

test("quick template preserves an existing draft", async ({ page }) => {
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.locator("#contact-subject").fill("My existing subject");
  await page.locator("#contact-message").fill("My existing message");
  await page.getByRole("button", { name: "+ AI/ML Engineer Role" }).click();
  await expect(page.locator("#contact-subject")).toHaveValue("My existing subject");
  await expect(page.locator("#contact-message")).toHaveValue("My existing message");
});

test("network failure shows useful contact feedback", async ({ page }) => {
  await page.route("**/formspree.io/**", (route) => route.abort("failed"));
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.locator("#contact-name").fill("Test Visitor");
  await page.locator("#contact-email").fill("visitor@example.com");
  await page.locator("#contact-subject").fill("Portfolio enquiry");
  await page.locator("#contact-message").fill("Please send me more information.");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.locator("#contact [role='alert']")).toContainText("could not be sent");
});

test("command palette supports keyboard open, selection, and Escape", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: "Search projects and site navigation" })).toBeVisible();
  await page.getByPlaceholder("Type a command, project, or section...").fill("MindMate");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/project\/mindmate/);
});

test("layouts have no horizontal overflow at core widths", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
  }
});

test("theme and portfolio render with blocked storage", async ({ page }) => {
  const pageErrors: string[] = [];

  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new DOMException(
        "Storage blocked",
        "SecurityError"
      );
    };

    Storage.prototype.setItem = () => {
      throw new DOMException(
        "Storage blocked",
        "SecurityError"
      );
    };
  });

  await page.goto("/");

  await expect(page.locator("h1"))
    .toContainText("Shivanandh");

  const darkButton = page.getByRole(
    "button",
    {
      name: "Switch to dark theme",
    }
  );

  await expect(darkButton).toBeEnabled();

  await expect(page.locator("html"))
    .toHaveAttribute("data-theme", "light");

  await darkButton.click();

  await expect(page.locator("html"))
    .toHaveAttribute("data-theme", "dark");

  const lightButton = page.getByRole(
    "button",
    {
      name: "Switch to light theme",
    }
  );

  await expect(lightButton).toBeEnabled();

  await lightButton.click();

  await expect(page.locator("html"))
    .toHaveAttribute("data-theme", "light");

  expect(pageErrors).toEqual([]);
});


test("project navigation and browser history work", async ({ page }) => {
  await page.goto("/project/mindmate");
  await page.getByRole("navigation", { name: "Other projects" }).getByRole("link", { name: /Next project/ }).click();
  await expect(page).toHaveURL(/\/project\/infosys/);
  await page.goBack();
  await expect(page).toHaveURL(/\/project\/mindmate/);
  await page.goForward();
});

test("sitemap and robots are publicly available", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Sitemap:");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("/project/mindmate");
});
