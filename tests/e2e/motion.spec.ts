import { expect, test } from "@playwright/test";

const story = "#how-it-works";

test("scroll story advances through all four steps", async ({ page }) => {
  await page.goto("/");
  const phone = page.locator(`${story} [aria-hidden] p.font-display`);
  for (const [progress, title] of [[0.05, "Discover"], [0.4, "Connect"], [0.65, "Understand"], [0.95, "Access care"]] as const) {
    await page.evaluate(
      ([selector, p]) => {
        const track = document.querySelector<HTMLElement>(`${selector} > div`)!;
        const top = track.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (track.offsetHeight - window.innerHeight) * p, behavior: "instant" });
      },
      [story, progress] as const,
    );
    await expect(phone.filter({ visible: true })).toHaveText([title]);
  }
});

test("scrolling reveals every section @mobile", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-hidden]").first()).toBeAttached();
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await expect(page.locator("[data-hidden]")).toHaveCount(0);
});

test("reduced motion: nothing is pinned or hidden", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(`${story} ol > li`)).toHaveCount(4);
  await expect(page.locator("[data-hidden]")).toHaveCount(0);
  const position = await page.locator(`${story} > div > div`).evaluate((el) => getComputedStyle(el).position);
  expect(position).not.toBe("sticky");
  await context.close();
});

test("provider cards open the profile, and unknown profiles are real 404s", async ({ page }) => {
  await page.goto("/providers");
  const link = page.locator("article h3 a").first();
  await link.click();
  await page.waitForURL(/\/providers\/[^/?]+$/);
  await expect(page.locator("h1")).toHaveCount(1);
  expect((await page.goto("/providers/does-not-exist"))?.status()).toBe(404);
});
