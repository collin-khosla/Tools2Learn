# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-website.spec.js >> Tools2Learn Website Tests >> Navigate to Essay Feedback tool via tool card
- Location: test-website.spec.js:69:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('text=Essay Feedback').locator('..').locator('text=Open Tool')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e5]:
        - link "Tools2Learn Home" [ref=e6] [cursor=pointer]:
          - /url: /
          - generic [ref=e7]: 📚
          - generic [ref=e8]: Tools2Learn
        - navigation "Main navigation" [ref=e9]:
          - link "Home" [ref=e10] [cursor=pointer]:
            - /url: /
          - link "Tools" [ref=e11] [cursor=pointer]:
            - /url: /tools
          - link "About" [ref=e12] [cursor=pointer]:
            - /url: /about
          - link "Contact" [ref=e13] [cursor=pointer]:
            - /url: /contact
        - search [ref=e14]:
          - generic [ref=e15]: Search tools
          - searchbox "Search tools" [ref=e16]
          - img
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e20]:
          - heading "Tool Directory" [level=1] [ref=e21]
          - paragraph [ref=e22]: Browse, search, and discover all available study tools
        - generic [ref=e25]:
          - generic [ref=e26]:
            - generic [ref=e27]: Search tools
            - searchbox "Search tools" [ref=e28]
            - img
          - generic [ref=e29]:
            - combobox [ref=e31]:
              - option "All Categories" [selected]
              - option "Writing Tools"
            - combobox [ref=e33]:
              - 'option "Sort: Name (A-Z)" [selected]'
              - 'option "Sort: Category"'
              - 'option "Sort: Featured First"'
        - generic [ref=e35]:
          - paragraph [ref=e37]:
            - text: Showing
            - strong [ref=e38]: "3"
            - text: of
            - strong [ref=e39]: "3"
            - text: tools
          - generic [ref=e40]:
            - generic [ref=e41]:
              - generic [ref=e42]:
                - generic [ref=e43]: 🔧
                - generic [ref=e44]:
                  - heading "ELA Book Archive" [level=3] [ref=e45]
                  - paragraph [ref=e46]: Browse annotated book notes, ratings, and recommendations from the ELA community.
              - generic [ref=e48]:
                - generic [ref=e49]: ELA
                - generic [ref=e50]: archive
                - generic [ref=e51]: books
                - generic [ref=e52]: themes
                - generic [ref=e53]: "+2"
              - generic [ref=e54]:
                - generic [ref=e55]:
                  - generic [ref=e56]: Writing
                  - generic [ref=e57]: Featured
                - link "Open Tool" [ref=e58] [cursor=pointer]:
                  - /url: /tools/ela-book-archive
            - generic [ref=e59]:
              - generic [ref=e60]:
                - generic [ref=e61]: 🔧
                - generic [ref=e62]:
                  - heading "ELA Book Discussion" [level=3] [ref=e63]
                  - paragraph [ref=e64]: Discuss books, share analysis, and vote on the strongest perspectives for the archive.
              - generic [ref=e66]:
                - generic [ref=e67]: ELA
                - generic [ref=e68]: discussion
                - generic [ref=e69]: books
                - generic [ref=e70]: themes
                - generic [ref=e71]: "+2"
              - generic [ref=e72]:
                - generic [ref=e73]:
                  - generic [ref=e74]: Writing
                  - generic [ref=e75]: Featured
                - link "Open Tool" [ref=e76] [cursor=pointer]:
                  - /url: /tools/ela-book-discussion
            - generic [ref=e77]:
              - generic [ref=e78]:
                - generic [ref=e79]: 📇
                - generic [ref=e80]:
                  - heading "Essay Feedback" [level=3] [ref=e81]
                  - paragraph [ref=e82]: Post essays for feedback from other students and improve your writing with community insights.
              - generic [ref=e84]:
                - generic [ref=e85]: essay
                - generic [ref=e86]: feedback
                - generic [ref=e87]: writing
                - generic [ref=e88]: peer review
                - generic [ref=e89]: "+1"
              - generic [ref=e90]:
                - generic [ref=e91]:
                  - generic [ref=e92]: Writing
                  - generic [ref=e93]: Featured
                - link "Open Tool" [ref=e94] [cursor=pointer]:
                  - /url: /tools/essay-feedback
    - contentinfo [ref=e95]:
      - generic [ref=e96]:
        - generic [ref=e97]:
          - generic [ref=e98]:
            - link "Tools2Learn Home" [ref=e99] [cursor=pointer]:
              - /url: /
              - generic [ref=e100]: 📚
              - generic [ref=e101]: Tools2Learn
            - paragraph [ref=e102]: Smart tools for better learning. Practical study aids designed to help students learn, practice, and succeed.
            - generic [ref=e103]:
              - link "Twitter" [ref=e104] [cursor=pointer]:
                - /url: https://x.com/
                - img [ref=e105]
              - link "GitHub" [ref=e107] [cursor=pointer]:
                - /url: https://github.com/collin-khosla/tools2learn
                - img [ref=e108]
              - link "Discord" [ref=e110] [cursor=pointer]:
                - /url: https://discord.com/
                - img [ref=e111]
          - generic [ref=e113]:
            - heading "Tools" [level=4] [ref=e114]
            - list [ref=e115]:
              - listitem [ref=e116]:
                - link "All Tools" [ref=e117] [cursor=pointer]:
                  - /url: /tools
              - listitem [ref=e118]:
                - link "Study Tools" [ref=e119] [cursor=pointer]:
                  - /url: /tools?category=study
              - listitem [ref=e120]:
                - link "Writing Tools" [ref=e121] [cursor=pointer]:
                  - /url: /tools?category=writing
              - listitem [ref=e122]:
                - link "Math Tools" [ref=e123] [cursor=pointer]:
                  - /url: /tools?category=math
              - listitem [ref=e124]:
                - link "Science Tools" [ref=e125] [cursor=pointer]:
                  - /url: /tools?category=science
              - listitem [ref=e126]:
                - link "Productivity" [ref=e127] [cursor=pointer]:
                  - /url: /tools?category=productivity
              - listitem [ref=e128]:
                - link "Test Prep" [ref=e129] [cursor=pointer]:
                  - /url: /tools?category=test-prep
          - generic [ref=e130]:
            - heading "Company" [level=4] [ref=e131]
            - list [ref=e132]:
              - listitem [ref=e133]:
                - link "About Us" [ref=e134] [cursor=pointer]:
                  - /url: /about
              - listitem [ref=e135]:
                - link "Changelog" [ref=e136] [cursor=pointer]:
                  - /url: /changelog
              - listitem [ref=e137]:
                - link "Contact" [ref=e138] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e139]:
                - link "Privacy Policy" [ref=e140] [cursor=pointer]:
                  - /url: /privacy
              - listitem [ref=e141]:
                - link "Terms of Service" [ref=e142] [cursor=pointer]:
                  - /url: /terms
          - generic [ref=e143]:
            - heading "Resources" [level=4] [ref=e144]
            - list [ref=e145]:
              - listitem [ref=e146]:
                - link "Study Tips Blog" [ref=e147] [cursor=pointer]:
                  - /url: /blog
              - listitem [ref=e148]:
                - link "Help Center" [ref=e149] [cursor=pointer]:
                  - /url: /help
              - listitem [ref=e150]:
                - link "Send Feedback" [ref=e151] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e152]:
                - link "Accessibility" [ref=e153] [cursor=pointer]:
                  - /url: /accessibility
        - paragraph [ref=e155]: © 2026 Tools2Learn. All rights reserved.
  - button "Open Next.js Dev Tools" [ref=e161] [cursor=pointer]:
    - img [ref=e162]
  - alert [ref=e165]
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | test.describe('Tools2Learn Website Tests', () => {
  4   | 
  5   |   test('Home page loads correctly', async ({ page }) => {
  6   |     await page.goto('http://localhost:3000');
  7   |     await expect(page).toHaveTitle(/Tools2Learn/);
  8   |     await expect(page.locator('h1')).toContainText('Smart Tools for Better Learning');
  9   |     await page.screenshot({ path: 'test-results/home-page.png', fullPage: true });
  10  |   });
  11  | 
  12  |   test('Navigation works - About page', async ({ page }) => {
  13  |     await page.goto('http://localhost:3000');
  14  |     await page.click('nav a[href="/about"]');
  15  |     await expect(page).toHaveURL(/.*about/);
  16  |     await expect(page.locator('h1')).toContainText('About Tools2Learn');
  17  |     await page.screenshot({ path: 'test-results/about-page.png', fullPage: true });
  18  |   });
  19  | 
  20  |   test('Navigation works - Tools page', async ({ page }) => {
  21  |     await page.goto('http://localhost:3000');
  22  |     await page.click('nav a[href="/tools"]');
  23  |     await expect(page).toHaveURL(/.*tools/);
  24  |     await expect(page.locator('h1')).toContainText('Tool Directory');
  25  |     await page.screenshot({ path: 'test-results/tools-page.png', fullPage: true });
  26  |   });
  27  | 
  28  |   test('Navigation works - Contact page', async ({ page }) => {
  29  |     await page.goto('http://localhost:3000');
  30  |     await page.click('nav a[href="/contact"]');
  31  |     await expect(page).toHaveURL(/.*contact/);
  32  |     await page.screenshot({ path: 'test-results/contact-page.png', fullPage: true });
  33  |   });
  34  | 
  35  |   test('Tools page - ELA Book Archive tool card exists', async ({ page }) => {
  36  |     await page.goto('http://localhost:3000/tools');
  37  |     await expect(page.locator('text=ELA Book Archive')).toBeVisible();
  38  |     await page.screenshot({ path: 'test-results/tools-ela-archive.png', fullPage: true });
  39  |   });
  40  | 
  41  |   test('Tools page - ELA Book Discussion tool card exists', async ({ page }) => {
  42  |     await page.goto('http://localhost:3000/tools');
  43  |     await expect(page.locator('text=ELA Book Discussion')).toBeVisible();
  44  |     await page.screenshot({ path: 'test-results/tools-ela-discussion.png', fullPage: true });
  45  |   });
  46  | 
  47  |   test('Tools page - Essay Feedback tool card exists', async ({ page }) => {
  48  |     await page.goto('http://localhost:3000/tools');
  49  |     await expect(page.locator('text=Essay Feedback')).toBeVisible();
  50  |     await page.screenshot({ path: 'test-results/tools-essay-feedback.png', fullPage: true });
  51  |   });
  52  | 
  53  |   test('Navigate to ELA Book Archive tool via tool card', async ({ page }) => {
  54  |     await page.goto('http://localhost:3000/tools');
  55  |     await page.click('text=ELA Book Archive >> .. >> text=Open Tool');
  56  |     await expect(page).toHaveURL(/.*ela-book-archive/);
  57  |     await expect(page.locator('h2')).toContainText('Explore book analysis');
  58  |     await page.screenshot({ path: 'test-results/ela-book-archive.png', fullPage: true });
  59  |   });
  60  | 
  61  |   test('Navigate to ELA Book Discussion tool via tool card', async ({ page }) => {
  62  |     await page.goto('http://localhost:3000/tools');
  63  |     await page.click('text=ELA Book Discussion >> .. >> text=Open Tool');
  64  |     await expect(page).toHaveURL(/.*ela-book-discussion/);
  65  |     await expect(page.locator('h2')).toContainText('Share perspectives');
  66  |     await page.screenshot({ path: 'test-results/ela-book-discussion.png', fullPage: true });
  67  |   });
  68  | 
  69  |   test('Navigate to Essay Feedback tool via tool card', async ({ page }) => {
  70  |     await page.goto('http://localhost:3000/tools');
> 71  |     await page.click('text=Essay Feedback >> .. >> text=Open Tool');
      |                ^ Error: page.click: Test timeout of 30000ms exceeded.
  72  |     await expect(page).toHaveURL(/.*essay-feedback/);
  73  |     await expect(page.locator('h2')).toContainText('Share your writing');
  74  |     await page.screenshot({ path: 'test-results/essay-feedback.png', fullPage: true });
  75  |   });
  76  | 
  77  |   test('Navigate back to Home from About', async ({ page }) => {
  78  |     await page.goto('http://localhost:3000/about');
  79  |     await page.click('nav a[href="/"]');
  80  |     await expect(page).toHaveURL('http://localhost:3000/');
  81  |     await expect(page.locator('h1')).toContainText('Smart Tools for Better Learning');
  82  |     await page.screenshot({ path: 'test-results/home-from-about.png', fullPage: true });
  83  |   });
  84  | 
  85  |   test('Navigate back to Home from Tools', async ({ page }) => {
  86  |     await page.goto('http://localhost:3000/tools');
  87  |     await page.click('nav a[href="/"]');
  88  |     await expect(page).toHaveURL('http://localhost:3000/');
  89  |     await page.screenshot({ path: 'test-results/home-from-tools.png', fullPage: true });
  90  |   });
  91  | 
  92  |   test('Footer exists on all pages', async ({ page }) => {
  93  |     await page.goto('http://localhost:3000');
  94  |     await expect(page.locator('footer')).toBeVisible();
  95  |     await expect(page.locator('footer')).toContainText('Tools2Learn');
  96  | 
  97  |     await page.goto('http://localhost:3000/about');
  98  |     await expect(page.locator('footer')).toBeVisible();
  99  | 
  100 |     await page.goto('http://localhost:3000/tools');
  101 |     await expect(page.locator('footer')).toBeVisible();
  102 |   });
  103 | 
  104 |   test('Check for Blog page', async ({ page }) => {
  105 |     await page.goto('http://localhost:3000/blog');
  106 |     await expect(page.locator('h1')).toContainText('Study Tips and Updates');
  107 |     await page.screenshot({ path: 'test-results/blog-page.png', fullPage: true });
  108 |   });
  109 | 
  110 |   test('Check for Help page', async ({ page }) => {
  111 |     await page.goto('http://localhost:3000/help');
  112 |     await expect(page.locator('h1')).toContainText('Help Center');
  113 |     await page.screenshot({ path: 'test-results/help-page.png', fullPage: true });
  114 |   });
  115 | 
  116 |   test('Check for Privacy page', async ({ page }) => {
  117 |     await page.goto('http://localhost:3000/privacy');
  118 |     await expect(page.locator('h1')).toContainText('Privacy Policy');
  119 |     await page.screenshot({ path: 'test-results/privacy-page.png', fullPage: true });
  120 |   });
  121 | 
  122 |   test('Check for Terms page', async ({ page }) => {
  123 |     await page.goto('http://localhost:3000/terms');
  124 |     await expect(page.locator('h1')).toContainText('Terms of Service');
  125 |     await page.screenshot({ path: 'test-results/terms-page.png', fullPage: true });
  126 |   });
  127 | 
  128 |   test('Check for Accessibility page', async ({ page }) => {
  129 |     await page.goto('http://localhost:3000/accessibility');
  130 |     await expect(page.locator('h1')).toContainText('Accessibility Statement');
  131 |     await page.screenshot({ path: 'test-results/accessibility-page.png', fullPage: true });
  132 |   });
  133 | 
  134 |   test('Check for Contact page', async ({ page }) => {
  135 |     await page.goto('http://localhost:3000/contact');
  136 |     await expect(page.locator('h1')).toContainText('Contact');
  137 |     await page.screenshot({ path: 'test-results/contact-page.png', fullPage: true });
  138 |   });
  139 | 
  140 |   test('Check for Changelog page', async ({ page }) => {
  141 |     await page.goto('http://localhost:3000/changelog');
  142 |     await page.screenshot({ path: 'test-results/changelog-page.png', fullPage: true });
  143 |   });
  144 | 
  145 |   test('Navbar responsive - mobile menu', async ({ page }) => {
  146 |     await page.setViewportSize({ width: 375, height: 667 });
  147 |     await page.goto('http://localhost:3000');
  148 |     await page.screenshot({ path: 'test-results/mobile-home.png', fullPage: true });
  149 | 
  150 |     const menuButton = page.locator('button[aria-label="Toggle menu"]');
  151 |     if (await menuButton.isVisible()) {
  152 |       await menuButton.click();
  153 |       await page.screenshot({ path: 'test-results/mobile-menu-open.png', fullPage: true });
  154 |     }
  155 |   });
  156 | 
  157 |   test('Test ELA Book Archive tool functionality', async ({ page }) => {
  158 |     await page.goto('http://localhost:3000/tools/ela-book-archive');
  159 |     await page.screenshot({ path: 'test-results/ela-book-archive-tool.png', fullPage: true });
  160 | 
  161 |     const searchInput = page.locator('input[type="search"]').first();
  162 |     if (await searchInput.isVisible({ timeout: 2000 })) {
  163 |       await searchInput.fill('test');
  164 |       await page.screenshot({ path: 'test-results/ela-book-archive-search.png', fullPage: true });
  165 |     }
  166 |   });
  167 | 
  168 |   test('Test ELA Book Discussion tool functionality', async ({ page }) => {
  169 |     await page.goto('http://localhost:3000/tools/ela-book-discussion');
  170 |     await page.screenshot({ path: 'test-results/ela-book-discussion-tool.png', fullPage: true });
  171 | 
```