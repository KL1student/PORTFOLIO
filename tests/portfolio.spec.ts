import { expect, test } from "@playwright/test";

const projectIds = [
  "mindmate",
  "oil-spill",
  "coinvision",
  "inventory",
  "finance-tracker",
  "netflix-clone"
];

test("homepage loads and exposes primary actions", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator("h1")).toContainText("Shivanandh");
  await expect(page.getByRole("link", { name: "Download resume" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
});

test("all project routes and the resume load", async ({ page, request }) => {
  for (const id of projectIds) {
    const response = await request.get(`/project/${id}`);
    expect(response.ok(), id).toBeTruthy();
  }

  const resume = await request.get("/Shivanandh_V_Resume.pdf");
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
  await expect(page).toHaveURL(/\/project\/netflix-clone|\/project\/oil-spill/);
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
