# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-website.spec.js >> Tools2Learn Website Tests >> Home page - Featured tools section
- Location: test-website.spec.js:262:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Featured Tools')
Expected: visible
Error: strict mode violation: locator('text=Featured Tools') resolved to 2 elements:
    1) <button class="inline-flex items-center justify-center rounded-full font-semibold transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed border shadow-sm bg-white text-slate-700 border-slate-300 hover:bg-slate-100 focus:ring-slate-300 px-6 py-3 text-lg gap-2 w-auto sm:w-auto">Featured Tools</button> aka getByRole('button', { name: 'Featured Tools' })
    2) <h2 class="text-3xl font-bold text-gray-900 mb-3">Featured Tools</h2> aka getByRole('heading', { name: 'Featured Tools' })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=Featured Tools')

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
        - generic [ref=e21]:
          - heading "Smart Tools for Better Learning" [level=1] [ref=e22]
          - paragraph [ref=e23]: Study smarter with practical tools designed to help students learn, practice, and succeed.
          - paragraph [ref=e24]: Explore ELA book archives, peer essay feedback, discussion spaces, and study resources in one free student hub.
          - generic [ref=e25]:
            - link "Explore All Tools" [ref=e26] [cursor=pointer]:
              - /url: /tools
              - button "Explore All Tools" [ref=e27]
            - link "Featured Tools" [ref=e28] [cursor=pointer]:
              - /url: /tools?featured=true
              - button "Featured Tools" [ref=e29]
        - generic [ref=e31]:
          - generic [ref=e32]:
            - heading "Featured Tools" [level=2] [ref=e33]
            - paragraph [ref=e34]: Our most popular tools to get you started
          - generic [ref=e35]:
            - generic [ref=e36]:
              - generic [ref=e37]: 🔧
              - generic [ref=e38]:
                - heading "ELA Book Archive" [level=3] [ref=e39]
                - paragraph [ref=e40]: Browse annotated book notes, ratings, and recommendations from the ELA community.
                - paragraph [ref=e41]: A searchable archive for ELA book themes, symbols, character notes, and community-recommended readings. Use it to support essays and classroom discussions.
              - generic [ref=e42]:
                - generic [ref=e43]:
                  - generic [ref=e44]: Writing
                  - generic [ref=e45]: beginner
                - link "Open Tool" [ref=e46] [cursor=pointer]:
                  - /url: /tools/ela-book-archive
            - generic [ref=e47]:
              - generic [ref=e48]: 🔧
              - generic [ref=e49]:
                - heading "ELA Book Discussion" [level=3] [ref=e50]
                - paragraph [ref=e51]: Discuss books, share analysis, and vote on the strongest perspectives for the archive.
                - paragraph [ref=e52]: A space to discuss themes, symbols, and character arcs in books. Students submit perspectives, and the winning ideas are added to the ELA Book Archive.
              - generic [ref=e53]:
                - generic [ref=e54]:
                  - generic [ref=e55]: Writing
                  - generic [ref=e56]: beginner
                - link "Open Tool" [ref=e57] [cursor=pointer]:
                  - /url: /tools/ela-book-discussion
            - generic [ref=e58]:
              - generic [ref=e59]: 📇
              - generic [ref=e60]:
                - heading "Essay Feedback" [level=3] [ref=e61]
                - paragraph [ref=e62]: Post essays for feedback from other students and improve your writing with community insights.
                - paragraph [ref=e63]: A peer feedback tool that lets students share essay excerpts and receive suggestions for improvement. Ideal for drafts, thesis statements, and revisions.
              - generic [ref=e64]:
                - generic [ref=e65]:
                  - generic [ref=e66]: Writing
                  - generic [ref=e67]: beginner
                - link "Open Tool" [ref=e68] [cursor=pointer]:
                  - /url: /tools/essay-feedback
          - link "View All Tools →" [ref=e70] [cursor=pointer]:
            - /url: /tools
            - button "View All Tools →" [ref=e71]
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "Community Hub" [level=2] [ref=e75]
            - paragraph [ref=e76]: Share book insights, vote on discussion ideas, and submit essays for feedback.
          - generic [ref=e77]:
            - article [ref=e78]:
              - generic [ref=e79]: 📚
              - heading "Book Archive" [level=3] [ref=e80]
              - paragraph [ref=e81]: Store notes on themes, symbols, and recommendations for books in one searchable archive.
            - article [ref=e82]:
              - generic [ref=e83]: 💬
              - heading "Book Discussions" [level=3] [ref=e84]
              - paragraph [ref=e85]: Discuss unique books with peers and help promote the best analysis into the archive.
            - article [ref=e86]:
              - generic [ref=e87]: 📝
              - heading "Essay Feedback" [level=3] [ref=e88]
              - paragraph [ref=e89]: Post your essays for peer review and improve your writing with real student suggestions.
            - article [ref=e90]:
              - generic [ref=e91]: ⭐
              - heading "Tool Suggestions" [level=3] [ref=e92]
              - paragraph [ref=e93]: Share ideas for new study tools and help shape what comes next in Tools2Learn.
        - generic [ref=e95]:
          - generic [ref=e96]:
            - heading "Browse by Category" [level=2] [ref=e97]
            - paragraph [ref=e98]: Find tools organized by subject and purpose
          - link "Writing Tools Tools for essays, notes, and written assignments 3 tools" [ref=e100] [cursor=pointer]:
            - /url: /tools?category=writing
            - generic [ref=e101]: ✏️
            - heading "Writing Tools" [level=3] [ref=e102]
            - paragraph [ref=e103]: Tools for essays, notes, and written assignments
            - generic [ref=e104]: 3 tools
        - generic [ref=e106]:
          - generic [ref=e107]:
            - heading "Why Tools2Learn?" [level=2] [ref=e108]
            - paragraph [ref=e109]: Built for students, by people who understand learning
          - generic [ref=e110]:
            - article [ref=e111]:
              - generic [ref=e112]: 📘
              - heading "Community-Driven" [level=3] [ref=e113]
              - paragraph [ref=e114]: Students can share insights, vote on discussions, and help build the archive together.
            - article [ref=e115]:
              - generic [ref=e116]: 🧠
              - heading "Built for Learning" [level=3] [ref=e117]
              - paragraph [ref=e118]: Tools are designed to support study habits without overwhelming you with clutter.
            - article [ref=e119]:
              - generic [ref=e120]: 🤝
              - heading "Peer Feedback" [level=3] [ref=e121]
              - paragraph [ref=e122]: Get suggestions from other learners and improve essays, book analysis, and study strategies.
            - article [ref=e123]:
              - generic [ref=e124]: 🌱
              - heading "Always Improving" [level=3] [ref=e125]
              - paragraph [ref=e126]: New tools and study resources are added based on what students ask for most.
        - generic [ref=e128]:
          - heading "Ready to Study Smarter?" [level=2] [ref=e129]
          - paragraph [ref=e130]: Join thousands of students using Tools2Learn to improve their grades and save time.
          - generic [ref=e131]:
            - link "Start Learning Free" [ref=e132] [cursor=pointer]:
              - /url: /tools
              - button "Start Learning Free" [ref=e133]
            - link "Learn More" [ref=e134] [cursor=pointer]:
              - /url: /about
              - button "Learn More" [ref=e135]
    - contentinfo [ref=e136]:
      - generic [ref=e137]:
        - generic [ref=e138]:
          - generic [ref=e139]:
            - link "Tools2Learn Home" [ref=e140] [cursor=pointer]:
              - /url: /
              - generic [ref=e141]: 📚
              - generic [ref=e142]: Tools2Learn
            - paragraph [ref=e143]: Smart tools for better learning. Practical study aids designed to help students learn, practice, and succeed.
            - generic [ref=e144]:
              - link "Twitter" [ref=e145] [cursor=pointer]:
                - /url: https://x.com/
                - img [ref=e146]
              - link "GitHub" [ref=e148] [cursor=pointer]:
                - /url: https://github.com/collin-khosla/tools2learn
                - img [ref=e149]
              - link "Discord" [ref=e151] [cursor=pointer]:
                - /url: https://discord.com/
                - img [ref=e152]
          - generic [ref=e154]:
            - heading "Tools" [level=4] [ref=e155]
            - list [ref=e156]:
              - listitem [ref=e157]:
                - link "All Tools" [ref=e158] [cursor=pointer]:
                  - /url: /tools
              - listitem [ref=e159]:
                - link "Study Tools" [ref=e160] [cursor=pointer]:
                  - /url: /tools?category=study
              - listitem [ref=e161]:
                - link "Writing Tools" [ref=e162] [cursor=pointer]:
                  - /url: /tools?category=writing
              - listitem [ref=e163]:
                - link "Math Tools" [ref=e164] [cursor=pointer]:
                  - /url: /tools?category=math
              - listitem [ref=e165]:
                - link "Science Tools" [ref=e166] [cursor=pointer]:
                  - /url: /tools?category=science
              - listitem [ref=e167]:
                - link "Productivity" [ref=e168] [cursor=pointer]:
                  - /url: /tools?category=productivity
              - listitem [ref=e169]:
                - link "Test Prep" [ref=e170] [cursor=pointer]:
                  - /url: /tools?category=test-prep
          - generic [ref=e171]:
            - heading "Company" [level=4] [ref=e172]
            - list [ref=e173]:
              - listitem [ref=e174]:
                - link "About Us" [ref=e175] [cursor=pointer]:
                  - /url: /about
              - listitem [ref=e176]:
                - link "Changelog" [ref=e177] [cursor=pointer]:
                  - /url: /changelog
              - listitem [ref=e178]:
                - link "Contact" [ref=e179] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e180]:
                - link "Privacy Policy" [ref=e181] [cursor=pointer]:
                  - /url: /privacy
              - listitem [ref=e182]:
                - link "Terms of Service" [ref=e183] [cursor=pointer]:
                  - /url: /terms
          - generic [ref=e184]:
            - heading "Resources" [level=4] [ref=e185]
            - list [ref=e186]:
              - listitem [ref=e187]:
                - link "Study Tips Blog" [ref=e188] [cursor=pointer]:
                  - /url: /blog
              - listitem [ref=e189]:
                - link "Help Center" [ref=e190] [cursor=pointer]:
                  - /url: /help
              - listitem [ref=e191]:
                - link "Send Feedback" [ref=e192] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e193]:
                - link "Accessibility" [ref=e194] [cursor=pointer]:
                  - /url: /accessibility
        - paragraph [ref=e196]: © 2026 Tools2Learn. All rights reserved.
  - button "Open Next.js Dev Tools" [ref=e202] [cursor=pointer]:
    - img [ref=e203]
```

# Test source

```ts
  164 |       await page.screenshot({ path: 'test-results/ela-book-archive-search.png', fullPage: true });
  165 |     }
  166 |   });
  167 | 
  168 |   test('Test ELA Book Discussion tool functionality', async ({ page }) => {
  169 |     await page.goto('http://localhost:3000/tools/ela-book-discussion');
  170 |     await page.screenshot({ path: 'test-results/ela-book-discussion-tool.png', fullPage: true });
  171 | 
  172 |     const topicButton = page.locator('button:has-text("Themes in The Great Gatsby")').first();
  173 |     if (await topicButton.isVisible({ timeout: 2000 })) {
  174 |       await topicButton.click();
  175 |       await page.screenshot({ path: 'test-results/ela-book-discussion-topic.png', fullPage: true });
  176 |     }
  177 |   });
  178 | 
  179 |   test('Test Essay Feedback tool functionality', async ({ page }) => {
  180 |     await page.goto('http://localhost:3000/tools/essay-feedback');
  181 |     await page.screenshot({ path: 'test-results/essay-feedback-tool.png', fullPage: true });
  182 | 
  183 |     const textarea = page.locator('textarea').first();
  184 |     if (await textarea.isVisible({ timeout: 2000 })) {
  185 |       await textarea.fill('This is a test essay for feedback.');
  186 |       await page.screenshot({ path: 'test-results/essay-feedback-input.png', fullPage: true });
  187 |     }
  188 |   });
  189 | 
  190 |   test('Check for 404 page', async ({ page }) => {
  191 |     await page.goto('http://localhost:3000/nonexistent-page');
  192 |     await page.screenshot({ path: 'test-results/404-page.png', fullPage: true });
  193 |   });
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
> 264 |     await expect(page.locator('text=Featured Tools')).toBeVisible();
      |                                                       ^ Error: expect(locator).toBeVisible() failed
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
  294 |     if (await results.isVisible({ timeout: 2000 })) {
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