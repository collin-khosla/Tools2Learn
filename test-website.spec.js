const { test, expect } = require("@playwright/test");

test.describe("Tools2Learn Website Tests", () => {
  test("Home page loads correctly", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await expect(page).toHaveTitle(/Tools2Learn/);
    await expect(page.locator("h1")).toContainText(
      "Smart Tools for Better Learning",
    );
    await page.screenshot({
      path: "test-results/home-page.png",
      fullPage: true,
    });
  });

  test("Navigation works - About page", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await page.click('nav a[href="/about"]');
    await expect(page).toHaveURL(/.*about/);
    await expect(page.locator("h1")).toContainText("About Tools2Learn");
    await page.screenshot({
      path: "test-results/about-page.png",
      fullPage: true,
    });
  });

  test("Navigation works - Tools page", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await page.click('nav a[href="/tools"]');
    await expect(page).toHaveURL(/.*tools/);
    await expect(page.locator("h1")).toContainText("Tool Directory");
    await page.screenshot({
      path: "test-results/tools-page.png",
      fullPage: true,
    });
  });

  test("Navigation works - Contact page", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await page.click('nav a[href="/contact"]');
    await expect(page).toHaveURL(/.*contact/);
    await page.screenshot({
      path: "test-results/contact-page.png",
      fullPage: true,
    });
  });

  test("Tools page - ELA Book Archive tool card exists", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await expect(page.locator("text=ELA Book Archive")).toBeVisible();
    await page.screenshot({
      path: "test-results/tools-ela-archive.png",
      fullPage: true,
    });
  });

  test("Tools page - ELA Book Discussion tool card exists", async ({
    page,
  }) => {
    await page.goto("http://localhost:3000/tools");
    await expect(page.locator("text=ELA Book Discussion")).toBeVisible();
    await page.screenshot({
      path: "test-results/tools-ela-discussion.png",
      fullPage: true,
    });
  });

  test("Tools page - Essay Feedback tool card exists", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await expect(page.locator("text=Essay Feedback")).toBeVisible();
    await page.screenshot({
      path: "test-results/tools-essay-feedback.png",
      fullPage: true,
    });
  });

  test("Navigate to ELA Book Archive tool via tool card", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await page.click("text=ELA Book Archive >> .. >> text=Open Tool");
    await expect(page).toHaveURL(/.*ela-book-archive/);
    await expect(page.locator("h2")).toContainText("Explore book analysis");
    await page.screenshot({
      path: "test-results/ela-book-archive.png",
      fullPage: true,
    });
  });

  test("Navigate to ELA Book Discussion tool via tool card", async ({
    page,
  }) => {
    await page.goto("http://localhost:3000/tools");
    await page.click("text=ELA Book Discussion >> .. >> text=Open Tool");
    await expect(page).toHaveURL(/.*ela-book-discussion/);
    await expect(page.locator("h2")).toContainText("Share perspectives");
    await page.screenshot({
      path: "test-results/ela-book-discussion.png",
      fullPage: true,
    });
  });

  test("Navigate to Essay Feedback tool via tool card", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await page.click("text=Essay Feedback >> .. >> text=Open Tool");
    await expect(page).toHaveURL(/.*essay-feedback/);
    await expect(page.locator("h2")).toContainText("Share your writing");
    await page.screenshot({
      path: "test-results/essay-feedback.png",
      fullPage: true,
    });
  });

  test("Navigate to Feedback Box tool via tool card", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await page.click("text=Feedback Box >> .. >> text=Open Tool");
    await expect(page).toHaveURL(/.*feedback-box/);
    await page.screenshot({
      path: "test-results/feedback-box.png",
      fullPage: true,
    });
  });

  test("Navigate to ELA Book Archive Essays", async ({ page }) => {
    await page.goto("http://localhost:3000/tools/ela-book-archive/essays");
    await expect(page).toHaveURL(/.*essays/);
    await page.screenshot({
      path: "test-results/ela-book-archive-essays.png",
      fullPage: true,
    });
  });

  test("Navigate to ELA Book Archive Perspectives", async ({ page }) => {
    await page.goto(
      "http://localhost:3000/tools/ela-book-archive/perspectives",
    );
    await expect(page).toHaveURL(/.*perspectives/);
    await page.screenshot({
      path: "test-results/ela-book-archive-perspectives.png",
      fullPage: true,
    });
  });

  test("Navigate to ELA Book Discussion Perspectives", async ({ page }) => {
    await page.goto(
      "http://localhost:3000/tools/ela-book-discussion/perspectives",
    );
    await expect(page).toHaveURL(/.*perspectives/);
    await page.screenshot({
      path: "test-results/ela-book-discussion-perspectives.png",
      fullPage: true,
    });
  });

  test("Navigate back to Home from About", async ({ page }) => {
    await page.goto("http://localhost:3000/about");
    await page.click('nav a[href="/"]');
    await expect(page).toHaveURL("http://localhost:3000/");
    await expect(page.locator("h1")).toContainText(
      "Smart Tools for Better Learning",
    );
    await page.screenshot({
      path: "test-results/home-from-about.png",
      fullPage: true,
    });
  });

  test("Navigate back to Home from Tools", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await page.click('nav a[href="/"]');
    await expect(page).toHaveURL("http://localhost:3000/");
    await page.screenshot({
      path: "test-results/home-from-tools.png",
      fullPage: true,
    });
  });

  test("Tools page - Feedback box tool card exists", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await expect(page.locator("text=Feedback Box")).toBeVisible();
    await page.screenshot({
      path: "test-results/tools-feedback-box.png",
      fullPage: true,
    });
  });

  test("Navigate to Feedback Box tool via tool card", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    await page.click("text=Feedback Box >> .. >> text=Open Tool");
    await expect(page).toHaveURL(/.*feedback-box/);
    await page.screenshot({
      path: "test-results/feedback-box.png",
      fullPage: true,
    });
  });

  test("Footer exists on all pages", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.locator("footer")).toContainText("Tools2Learn");

    await page.goto("http://localhost:3000/about");
    await expect(page.locator("footer")).toBeVisible();

    await page.goto("http://localhost:3000/tools");
    await expect(page.locator("footer")).toBeVisible();
  });

  test("Check for Blog page", async ({ page }) => {
    await page.goto("http://localhost:3000/blog");
    await expect(page.locator("h1")).toContainText("Study Tips and Updates");
    await page.screenshot({
      path: "test-results/blog-page.png",
      fullPage: true,
    });
  });

  test("Check for Help page", async ({ page }) => {
    await page.goto("http://localhost:3000/help");
    await expect(page.locator("h1")).toContainText("Help Center");
    await page.screenshot({
      path: "test-results/help-page.png",
      fullPage: true,
    });
  });

  test("Check for Privacy page", async ({ page }) => {
    await page.goto("http://localhost:3000/privacy");
    await expect(page.locator("h1")).toContainText("Privacy Policy");
    await page.screenshot({
      path: "test-results/privacy-page.png",
      fullPage: true,
    });
  });

  test("Check for Terms page", async ({ page }) => {
    await page.goto("http://localhost:3000/terms");
    await expect(page.locator("h1")).toContainText("Terms of Service");
    await page.screenshot({
      path: "test-results/terms-page.png",
      fullPage: true,
    });
  });

  test("Check for Accessibility page", async ({ page }) => {
    await page.goto("http://localhost:3000/accessibility");
    await expect(page.locator("h1")).toContainText("Accessibility Statement");
    await page.screenshot({
      path: "test-results/accessibility-page.png",
      fullPage: true,
    });
  });

  test("Check for Contact page", async ({ page }) => {
    await page.goto("http://localhost:3000/contact");
    await expect(page.locator("h1")).toContainText("Contact");
    await page.screenshot({
      path: "test-results/contact-page.png",
      fullPage: true,
    });
  });

  test("Check for Changelog page", async ({ page }) => {
    await page.goto("http://localhost:3000/changelog");
    await page.screenshot({
      path: "test-results/changelog-page.png",
      fullPage: true,
    });
  });

  test("Navbar responsive - mobile menu", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("http://localhost:3000");
    await page.screenshot({
      path: "test-results/mobile-home.png",
      fullPage: true,
    });

    const menuButton = page.locator('button[aria-label="Toggle menu"]');
    if (await menuButton.isVisible()) {
      await menuButton.click();
      await page.screenshot({
        path: "test-results/mobile-menu-open.png",
        fullPage: true,
      });
    }
  });

  test("Test ELA Book Archive tool functionality", async ({ page }) => {
    await page.goto("http://localhost:3000/tools/ela-book-archive");
    await page.screenshot({
      path: "test-results/ela-book-archive-tool.png",
      fullPage: true,
    });

    const searchInput = page.locator('input[type="search"]').first();
    if (await searchInput.isVisible({ timeout: 2000 })) {
      await searchInput.fill("test");
      await page.screenshot({
        path: "test-results/ela-book-archive-search.png",
        fullPage: true,
      });
    }
  });

  test("ELA Book Archive tool - Sort functionality", async ({ page }) => {
    await page.goto("http://localhost:3000/tools/ela-book-archive");
    const sortSelect = page.locator("select#sortBy");
    if (await sortSelect.isVisible({ timeout: 2000 })) {
      await sortSelect.selectOption("latest");
      await page.screenshot({
        path: "test-results/ela-book-archive-sort-latest.png",
        fullPage: true,
      });
      await sortSelect.selectOption("rating");
      await page.screenshot({
        path: "test-results/ela-book-archive-sort-rating.png",
        fullPage: true,
      });
    }
  });

  test("Test ELA Book Discussion tool functionality", async ({ page }) => {
    await page.goto("http://localhost:3000/tools/ela-book-discussion");
    await page.screenshot({
      path: "test-results/ela-book-discussion-tool.png",
      fullPage: true,
    });

    const topicButton = page
      .locator('button:has-text("Themes in The Great Gatsby")')
      .first();
    if (await topicButton.isVisible({ timeout: 2000 })) {
      await topicButton.click();
      await page.screenshot({
        path: "test-results/ela-book-discussion-topic.png",
        fullPage: true,
      });
    }
  });

  test("ELA Book Discussion tool - Submission and Voting", async ({ page }) => {
    await page.goto("http://localhost:3000/tools/ela-book-discussion");

    // Test submission
    await page.fill("input#bookTitle", "The Great Gatsby");
    await page.fill("input#name", "Test User");
    await page.fill(
      "textarea#perspective",
      "This is a test perspective for the green light.",
    );
    await page.click("button[type='submit']");
    await page.waitForTimeout(500);
    await page.screenshot({
      path: "test-results/ela-book-discussion-submit.png",
      fullPage: true,
    });

    // Test voting
    const voteButton = page.locator('button:has-text("Vote")').first();
    if (await voteButton.isVisible({ timeout: 2000 })) {
      await voteButton.click();
      await page.screenshot({
        path: "test-results/ela-book-discussion-vote.png",
        fullPage: true,
      });
    }
  });

  test("Test ELA Book Discussion tool functionality", async ({ page }) => {
    await page.goto("http://localhost:3000/tools/ela-book-discussion");
    await page.screenshot({
      path: "test-results/ela-book-discussion-tool.png",
      fullPage: true,
    });

    const topicButton = page
      .locator('button:has-text("Themes in The Great Gatsby")')
      .first();
    if (await topicButton.isVisible({ timeout: 2000 })) {
      await topicButton.click();
      await page.screenshot({
        path: "test-results/ela-book-discussion-topic.png",
        fullPage: true,
      });
    }
  });

  test("Test Essay Feedback tool functionality", async ({ page }) => {
    await page.goto("http://localhost:3000/tools/essay-feedback");
    await page.screenshot({
      path: "test-results/essay-feedback-tool.png",
      fullPage: true,
    });

    const textarea = page.locator("textarea").first();
    if (await textarea.isVisible({ timeout: 2000 })) {
      await textarea.fill("This is a test essay for feedback.");
      await page.screenshot({
        path: "test-results/essay-feedback-input.png",
        fullPage: true,
      });
    }
  });

  test("Check for 404 page", async ({ page }) => {
    await page.goto("http://localhost:3000/nonexistent-page");
    await page.screenshot({
      path: "test-results/404-page.png",
      fullPage: true,
    });
  });

  test("Mobile responsiveness - tablet", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("http://localhost:3000");
    await page.screenshot({
      path: "test-results/tablet-home.png",
      fullPage: true,
    });

    await page.goto("http://localhost:3000/tools");
    await page.screenshot({
      path: "test-results/tablet-tools.png",
      fullPage: true,
    });
  });

  test("Desktop view - full width", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("http://localhost:3000");
    await page.screenshot({
      path: "test-results/desktop-home.png",
      fullPage: true,
    });

    await page.goto("http://localhost:3000/tools");
    await page.screenshot({
      path: "test-results/desktop-tools.png",
      fullPage: true,
    });
  });

  test("Check console for errors", async ({ page }) => {
    const errors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });
    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    await page.goto("http://localhost:3000");
    await page.waitForLoadState("networkidle");

    await page.goto("http://localhost:3000/tools");
    await page.waitForLoadState("networkidle");

    await page.goto("http://localhost:3000/about");
    await page.waitForLoadState("networkidle");

    await page.goto("http://localhost:3000/tools/ela-book-archive");
    await page.waitForLoadState("networkidle");

    await page.goto("http://localhost:3000/tools/ela-book-discussion");
    await page.waitForLoadState("networkidle");

    await page.goto("http://localhost:3000/tools/essay-feedback");
    await page.waitForLoadState("networkidle");

    console.log("Console errors found:", errors);
    if (errors.length > 0) {
      throw new Error(`Console errors found: ${errors.join(", ")}`);
    }
  });

  test("Search functionality in navbar", async ({ page }) => {
    await page.goto("http://localhost:3000");
    const searchInput = page.locator("#global-search");
    await searchInput.fill("ELA");
    await page.waitForTimeout(500);

    const results = page.locator("#search-results");
    if (await results.isVisible({ timeout: 2000 })) {
      await expect(results).toContainText("ELA Book Archive");
      await expect(results).toContainText("ELA Book Discussion");
      await page.screenshot({
        path: "test-results/search-results.png",
        fullPage: true,
      });
    }
  });

  test("Home page - Featured tools section", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await expect(page.locator("text=Featured Tools")).toBeVisible();
    await expect(page.locator("text=ELA Book Archive")).toBeVisible();
    await expect(page.locator("text=ELA Book Discussion")).toBeVisible();
    await expect(page.locator("text=Essay Feedback")).toBeVisible();
    await page.screenshot({
      path: "test-results/home-featured-tools.png",
      fullPage: true,
    });
  });

  test("Home page - Community Hub section", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await expect(page.locator("text=Community Hub")).toBeVisible();
    await expect(page.locator("text=Book Archive")).toBeVisible();
    await expect(page.locator("text=Book Discussions")).toBeVisible();
    await expect(page.locator("text=Essay Feedback")).toBeVisible();
    await page.screenshot({
      path: "test-results/home-community-hub.png",
      fullPage: true,
    });
  });

  test("Home page - Categories section", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await expect(page.locator("text=Browse by Category")).toBeVisible();
    await expect(page.locator("text=Writing")).toBeVisible();
    await page.screenshot({
      path: "test-results/home-categories.png",
      fullPage: true,
    });
  });

  test("Tools page - Search functionality", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    const searchInput = page.locator("#tool-search");
    await searchInput.fill("ELA");
    await page.waitForTimeout(500);

    const results = page.locator('[role="list"]');
    if (await results.isVisible({ timeout: 2000 })) {
      await expect(results).toContainText("ELA Book Archive");
      await expect(results).toContainText("ELA Book Discussion");
    }
    await page.screenshot({
      path: "test-results/tools-search.png",
      fullPage: true,
    });
  });

  test("Tools page - Category filter", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    const categorySelect = page.locator("select").first();
    await categorySelect.selectOption("writing");
    await page.waitForTimeout(500);

    await expect(page.locator("text=ELA Book Archive")).toBeVisible();
    await expect(page.locator("text=ELA Book Discussion")).toBeVisible();
    await expect(page.locator("text=Essay Feedback")).toBeVisible();
    await page.screenshot({
      path: "test-results/tools-category-filter.png",
      fullPage: true,
    });
  });

  test("Tools page - Sort by featured", async ({ page }) => {
    await page.goto("http://localhost:3000/tools");
    const sortSelect = page.locator("select").nth(1);
    await sortSelect.selectOption("featured");
    await page.waitForTimeout(500);
    await page.screenshot({
      path: "test-results/tools-sort-featured.png",
      fullPage: true,
    });
  });
});
