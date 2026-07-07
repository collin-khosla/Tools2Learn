# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-website.spec.js >> Tools2Learn Website Tests >> Tools page - Search functionality
- Location: test-website.spec.js:287:3

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('[role="list"]') resolved to 4 elements:
    1) <ul role="list" aria-label="Search results" class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 shadow-lg rounded-b-lg max-h-64 overflow-auto z-50">…</ul> aka getByRole('list', { name: 'Search results' })
    2) <ul role="list" class="space-y-2">…</ul> aka getByText('All ToolsStudy ToolsWriting')
    3) <ul role="list" class="space-y-2">…</ul> aka getByText('About UsChangelogContactPrivacy PolicyTerms of Service')
    4) <ul role="list" class="space-y-2">…</ul> aka getByText('Study Tips BlogHelp')

Call log:
    - checking visibility of locator('[role="list"]')

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
        - generic [ref=e24]:
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: Search tools
              - searchbox "Search tools" [active] [ref=e28]: ELA
              - img
              - list "Search results" [ref=e29]:
                - listitem [ref=e30]:
                  - link "ELA Book Archive writing" [ref=e31] [cursor=pointer]:
                    - /url: /tools/ela-book-archive
                    - generic [ref=e32]:
                      - paragraph [ref=e33]: ELA Book Archive
                      - paragraph [ref=e34]: writing
                - listitem [ref=e35]:
                  - link "ELA Book Discussion writing" [ref=e36] [cursor=pointer]:
                    - /url: /tools/ela-book-discussion
                    - generic [ref=e37]:
                      - paragraph [ref=e38]: ELA Book Discussion
                      - paragraph [ref=e39]: writing
                - listitem [ref=e40]:
                  - link "Essay Feedback writing" [ref=e41] [cursor=pointer]:
                    - /url: /tools/essay-feedback
                    - generic [ref=e42]:
                      - paragraph [ref=e43]: Essay Feedback
                      - paragraph [ref=e44]: writing
            - generic [ref=e45]:
              - combobox [ref=e47]:
                - option "All Categories" [selected]
                - option "Writing Tools"
              - combobox [ref=e49]:
                - 'option "Sort: Name (A-Z)" [selected]'
                - 'option "Sort: Category"'
                - 'option "Sort: Featured First"'
          - generic [ref=e50]:
            - generic [ref=e51]: "Active filters:"
            - generic [ref=e52]:
              - text: "Search: \"ELA\""
              - button "Remove search filter" [ref=e53]: ×
            - button "Clear All" [ref=e54]
        - generic [ref=e56]:
          - paragraph [ref=e58]:
            - text: Showing
            - strong [ref=e59]: "3"
            - text: of
            - strong [ref=e60]: "3"
            - text: tools
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - generic [ref=e64]: 🔧
                - generic [ref=e65]:
                  - heading "ELA Book Archive" [level=3] [ref=e66]
                  - paragraph [ref=e67]: Browse annotated book notes, ratings, and recommendations from the ELA community.
              - generic [ref=e69]:
                - generic [ref=e70]: ELA
                - generic [ref=e71]: archive
                - generic [ref=e72]: books
                - generic [ref=e73]: themes
                - generic [ref=e74]: "+2"
              - generic [ref=e75]:
                - generic [ref=e76]:
                  - generic [ref=e77]: Writing
                  - generic [ref=e78]: Featured
                - link "Open Tool" [ref=e79] [cursor=pointer]:
                  - /url: /tools/ela-book-archive
            - generic [ref=e80]:
              - generic [ref=e81]:
                - generic [ref=e82]: 🔧
                - generic [ref=e83]:
                  - heading "ELA Book Discussion" [level=3] [ref=e84]
                  - paragraph [ref=e85]: Discuss books, share analysis, and vote on the strongest perspectives for the archive.
              - generic [ref=e87]:
                - generic [ref=e88]: ELA
                - generic [ref=e89]: discussion
                - generic [ref=e90]: books
                - generic [ref=e91]: themes
                - generic [ref=e92]: "+2"
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: Writing
                  - generic [ref=e96]: Featured
                - link "Open Tool" [ref=e97] [cursor=pointer]:
                  - /url: /tools/ela-book-discussion
            - generic [ref=e98]:
              - generic [ref=e99]:
                - generic [ref=e100]: 📇
                - generic [ref=e101]:
                  - heading "Essay Feedback" [level=3] [ref=e102]
                  - paragraph [ref=e103]: Post essays for feedback from other students and improve your writing with community insights.
              - generic [ref=e105]:
                - generic [ref=e106]: essay
                - generic [ref=e107]: feedback
                - generic [ref=e108]: writing
                - generic [ref=e109]: peer review
                - generic [ref=e110]: "+1"
              - generic [ref=e111]:
                - generic [ref=e112]:
                  - generic [ref=e113]: Writing
                  - generic [ref=e114]: Featured
                - link "Open Tool" [ref=e115] [cursor=pointer]:
                  - /url: /tools/essay-feedback
    - contentinfo [ref=e116]:
      - generic [ref=e117]:
        - generic [ref=e118]:
          - generic [ref=e119]:
            - link "Tools2Learn Home" [ref=e120] [cursor=pointer]:
              - /url: /
              - generic [ref=e121]: 📚
              - generic [ref=e122]: Tools2Learn
            - paragraph [ref=e123]: Smart tools for better learning. Practical study aids designed to help students learn, practice, and succeed.
            - generic [ref=e124]:
              - link "Twitter" [ref=e125] [cursor=pointer]:
                - /url: https://x.com/
                - img [ref=e126]
              - link "GitHub" [ref=e128] [cursor=pointer]:
                - /url: https://github.com/collin-khosla/tools2learn
                - img [ref=e129]
              - link "Discord" [ref=e131] [cursor=pointer]:
                - /url: https://discord.com/
                - img [ref=e132]
          - generic [ref=e134]:
            - heading "Tools" [level=4] [ref=e135]
            - list [ref=e136]:
              - listitem [ref=e137]:
                - link "All Tools" [ref=e138] [cursor=pointer]:
                  - /url: /tools
              - listitem [ref=e139]:
                - link "Study Tools" [ref=e140] [cursor=pointer]:
                  - /url: /tools?category=study
              - listitem [ref=e141]:
                - link "Writing Tools" [ref=e142] [cursor=pointer]:
                  - /url: /tools?category=writing
              - listitem [ref=e143]:
                - link "Math Tools" [ref=e144] [cursor=pointer]:
                  - /url: /tools?category=math
              - listitem [ref=e145]:
                - link "Science Tools" [ref=e146] [cursor=pointer]:
                  - /url: /tools?category=science
              - listitem [ref=e147]:
                - link "Productivity" [ref=e148] [cursor=pointer]:
                  - /url: /tools?category=productivity
              - listitem [ref=e149]:
                - link "Test Prep" [ref=e150] [cursor=pointer]:
                  - /url: /tools?category=test-prep
          - generic [ref=e151]:
            - heading "Company" [level=4] [ref=e152]
            - list [ref=e153]:
              - listitem [ref=e154]:
                - link "About Us" [ref=e155] [cursor=pointer]:
                  - /url: /about
              - listitem [ref=e156]:
                - link "Changelog" [ref=e157] [cursor=pointer]:
                  - /url: /changelog
              - listitem [ref=e158]:
                - link "Contact" [ref=e159] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e160]:
                - link "Privacy Policy" [ref=e161] [cursor=pointer]:
                  - /url: /privacy
              - listitem [ref=e162]:
                - link "Terms of Service" [ref=e163] [cursor=pointer]:
                  - /url: /terms
          - generic [ref=e164]:
            - heading "Resources" [level=4] [ref=e165]
            - list [ref=e166]:
              - listitem [ref=e167]:
                - link "Study Tips Blog" [ref=e168] [cursor=pointer]:
                  - /url: /blog
              - listitem [ref=e169]:
                - link "Help Center" [ref=e170] [cursor=pointer]:
                  - /url: /help
              - listitem [ref=e171]:
                - link "Send Feedback" [ref=e172] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e173]:
                - link "Accessibility" [ref=e174] [cursor=pointer]:
                  - /url: /accessibility
        - paragraph [ref=e176]: © 2026 Tools2Learn. All rights reserved.
  - button "Open Next.js Dev Tools" [ref=e182] [cursor=pointer]:
    - img [ref=e183]
  - alert [ref=e186]
```

# Test source

```ts
  194 | 
  195 |   test('Mobile responsiveness - tablet', async ({ page }) => {
  196 |     await page.setViewportSize({ width: 768, height: 1024 });
  197 |     await page.goto('http://localhost:3000');
  198 |     await page.screenshot({ path: 'test-results/tablet-home.png', fullPage: true });
  199 | 
  200 |     await page.goto('http://localhost:3000/tools');
  201 |     await page.screenshot({ path: 'test-results/tablet-tools.png', fullPage: true });
  202 |   });
  203 | 
  204 |   test('Desktop view - full width', async ({ page }) => {
  205 |     await page.setViewportSize({ width: 1920, height: 1080 });
  206 |     await page.goto('http://localhost:3000');
  207 |     await page.screenshot({ path: 'test-results/desktop-home.png', fullPage: true });
  208 | 
  209 |     await page.goto('http://localhost:3000/tools');
  210 |     await page.screenshot({ path: 'test-results/desktop-tools.png', fullPage: true });
  211 |   });
  212 | 
  213 |   test('Check console for errors', async ({ page }) => {
  214 |     const errors = [];
  215 |     page.on('console', msg => {
  216 |       if (msg.type() === 'error') {
  217 |         errors.push(msg.text());
  218 |       }
  219 |     });
  220 |     page.on('pageerror', error => {
  221 |       errors.push(error.message);
  222 |     });
  223 | 
  224 |     await page.goto('http://localhost:3000');
  225 |     await page.waitForLoadState('networkidle');
  226 | 
  227 |     await page.goto('http://localhost:3000/tools');
  228 |     await page.waitForLoadState('networkidle');
  229 | 
  230 |     await page.goto('http://localhost:3000/about');
  231 |     await page.waitForLoadState('networkidle');
  232 | 
  233 |     await page.goto('http://localhost:3000/tools/ela-book-archive');
  234 |     await page.waitForLoadState('networkidle');
  235 | 
  236 |     await page.goto('http://localhost:3000/tools/ela-book-discussion');
  237 |     await page.waitForLoadState('networkidle');
  238 | 
  239 |     await page.goto('http://localhost:3000/tools/essay-feedback');
  240 |     await page.waitForLoadState('networkidle');
  241 | 
  242 |     console.log('Console errors found:', errors);
  243 |     if (errors.length > 0) {
  244 |       throw new Error(`Console errors found: ${errors.join(', ')}`);
  245 |     }
  246 |   });
  247 | 
  248 |   test('Search functionality in navbar', async ({ page }) => {
  249 |     await page.goto('http://localhost:3000');
  250 |     const searchInput = page.locator('#global-search');
  251 |     await searchInput.fill('ELA');
  252 |     await page.waitForTimeout(500);
  253 | 
  254 |     const results = page.locator('#search-results');
  255 |     if (await results.isVisible({ timeout: 2000 })) {
  256 |       await expect(results).toContainText('ELA Book Archive');
  257 |       await expect(results).toContainText('ELA Book Discussion');
  258 |       await page.screenshot({ path: 'test-results/search-results.png', fullPage: true });
  259 |     }
  260 |   });
  261 | 
  262 |   test('Home page - Featured tools section', async ({ page }) => {
  263 |     await page.goto('http://localhost:3000');
  264 |     await expect(page.locator('text=Featured Tools')).toBeVisible();
  265 |     await expect(page.locator('text=ELA Book Archive')).toBeVisible();
  266 |     await expect(page.locator('text=ELA Book Discussion')).toBeVisible();
  267 |     await expect(page.locator('text=Essay Feedback')).toBeVisible();
  268 |     await page.screenshot({ path: 'test-results/home-featured-tools.png', fullPage: true });
  269 |   });
  270 | 
  271 |   test('Home page - Community Hub section', async ({ page }) => {
  272 |     await page.goto('http://localhost:3000');
  273 |     await expect(page.locator('text=Community Hub')).toBeVisible();
  274 |     await expect(page.locator('text=Book Archive')).toBeVisible();
  275 |     await expect(page.locator('text=Book Discussions')).toBeVisible();
  276 |     await expect(page.locator('text=Essay Feedback')).toBeVisible();
  277 |     await page.screenshot({ path: 'test-results/home-community-hub.png', fullPage: true });
  278 |   });
  279 | 
  280 |   test('Home page - Categories section', async ({ page }) => {
  281 |     await page.goto('http://localhost:3000');
  282 |     await expect(page.locator('text=Browse by Category')).toBeVisible();
  283 |     await expect(page.locator('text=Writing')).toBeVisible();
  284 |     await page.screenshot({ path: 'test-results/home-categories.png', fullPage: true });
  285 |   });
  286 | 
  287 |   test('Tools page - Search functionality', async ({ page }) => {
  288 |     await page.goto('http://localhost:3000/tools');
  289 |     const searchInput = page.locator('#tool-search');
  290 |     await searchInput.fill('ELA');
  291 |     await page.waitForTimeout(500);
  292 | 
  293 |     const results = page.locator('[role="list"]');
> 294 |     if (await results.isVisible({ timeout: 2000 })) {
      |                       ^ Error: locator.isVisible: Error: strict mode violation: locator('[role="list"]') resolved to 4 elements:
  295 |       await expect(results).toContainText('ELA Book Archive');
  296 |       await expect(results).toContainText('ELA Book Discussion');
  297 |     }
  298 |     await page.screenshot({ path: 'test-results/tools-search.png', fullPage: true });
  299 |   });
  300 | 
  301 |   test('Tools page - Category filter', async ({ page }) => {
  302 |     await page.goto('http://localhost:3000/tools');
  303 |     const categorySelect = page.locator('select').first();
  304 |     await categorySelect.selectOption('writing');
  305 |     await page.waitForTimeout(500);
  306 | 
  307 |     await expect(page.locator('text=ELA Book Archive')).toBeVisible();
  308 |     await expect(page.locator('text=ELA Book Discussion')).toBeVisible();
  309 |     await expect(page.locator('text=Essay Feedback')).toBeVisible();
  310 |     await page.screenshot({ path: 'test-results/tools-category-filter.png', fullPage: true });
  311 |   });
  312 | 
  313 |   test('Tools page - Sort by featured', async ({ page }) => {
  314 |     await page.goto('http://localhost:3000/tools');
  315 |     const sortSelect = page.locator('select').nth(1);
  316 |     await sortSelect.selectOption('featured');
  317 |     await page.waitForTimeout(500);
  318 |     await page.screenshot({ path: 'test-results/tools-sort-featured.png', fullPage: true });
  319 |   });
  320 | });
```