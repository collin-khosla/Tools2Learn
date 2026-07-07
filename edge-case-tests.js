const { chromium } = require('playwright');

async function edgeCaseTests() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  page.on('pageerror', error => {
    errors.push(error.message);
  });

  const results = { passed: [], failed: [] };

  async function test(name, fn) {
    try {
      console.log(`Testing: ${name}`);
      await fn(page);
      results.passed.push(name);
      return true;
    } catch (e) {
      results.failed.push(`${name}: ${e.message}`);
      return false;
    }
  }

  // Test empty essay submission shows no error but doesn't submit
  await test('Empty essay submission blocked', async (p) => {
    await p.goto('http://localhost:3000/tools/essay-feedback', { waitUntil: 'networkidle' });
    await p.click('button:has-text("Submit for Feedback")');
    // Should not show success message
    await p.waitForTimeout(500);
    const hasSuccess = await p.locator('text=Your essay excerpt has been queued').isVisible().catch(() => false);
    if (hasSuccess) throw new Error('Empty essay was submitted');
  });

  // Test empty perspective submission validation
  await test('Empty perspective validation', async (p) => {
    await p.goto('http://localhost:3000/tools/ela-book-discussion', { waitUntil: 'networkidle' });
    await p.click('button:has-text("View All Topics")');
    await p.click('button:has-text("Themes in The Great Gatsby")');
    await p.click('button:has-text("Submit Perspective")');
    await p.waitForSelector('text=Please enter the book title');
  });

  // Test essay feedback with only whitespace
  await test('Whitespace-only essay blocked', async (p) => {
    await p.goto('http://localhost:3000/tools/essay-feedback', { waitUntil: 'networkidle' });
    await p.fill('textarea[placeholder*="Share your essay"]', '   \n\t  ');
    await p.click('button:has-text("Submit for Feedback")');
    await p.waitForTimeout(500);
    const hasSuccess = await p.locator('text=Your essay excerpt has been queued').isVisible().catch(() => false);
    if (hasSuccess) throw new Error('Whitespace-only essay was submitted');
  });

  // Test search with no results
  await test('Search with no results', async (p) => {
    await p.goto('http://localhost:3000/tools', { waitUntil: 'networkidle' });
    await p.fill('input[id="tool-search"]', 'nonexistenttoolxyz');
    await p.waitForSelector('text=No tools found');
  });

  // Test category filter - writing category (exists but has tools)
  await test('Category filter - writing', async (p) => {
    await p.goto('http://localhost:3000/tools', { waitUntil: 'networkidle' });
    await p.selectOption('select:has(option[value="writing"])', 'writing');
    await p.waitForSelector('text=Essay Feedback');
  });

  // Test sort by featured
  await test('Sort by featured first', async (p) => {
    await p.goto('http://localhost:3000/tools', { waitUntil: 'networkidle' });
    await p.selectOption('select:has(option[value="featured"])', 'featured');
    await p.waitForSelector('text=Essay Feedback');
  });

  // Test clear filters button
  await test('Clear all filters', async (p) => {
    await p.goto('http://localhost:3000/tools', { waitUntil: 'networkidle' });
    await p.fill('input[id="tool-search"]', 'essay');
    await p.waitForTimeout(500); // wait for dropdown to close
    await p.keyboard.press('Escape'); // close search dropdown
    await p.waitForTimeout(200);
    await p.locator('button:has-text("Clear All")').waitFor({ state: 'visible' });
    await p.click('button:has-text("Clear All")', { force: true });
    const searchValue = await p.inputValue('input[id="tool-search"]');
    if (searchValue !== '') throw new Error('Search not cleared');
  });

  // Test Navbar search result click (click the link in dropdown)
  await test('Navbar search result click', async (p) => {
    await p.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
    await p.fill('input[id="global-search"]', 'essay');
    await p.waitForSelector('text=Essay Feedback');
    await p.locator('a:has-text("Essay Feedback")').first().click();
    await p.waitForURL('**/tools/essay-feedback');
  });

  // Test contact form validation
  await test('Contact form validation', async (p) => {
    await p.goto('http://localhost:3000/contact', { waitUntil: 'networkidle' });
    await p.click('button:has-text("Send Message")');
    await p.waitForSelector('text=Name is required');
    await p.waitForSelector('text=Email is required');
    await p.waitForSelector('text=Subject is required');
    await p.waitForSelector('text=Message is required');
  });

  // Test contact form invalid email
  await test('Contact form invalid email', async (p) => {
    await p.goto('http://localhost:3000/contact', { waitUntil: 'networkidle' });
    await p.fill('input[name="email"]', 'invalid-email');
    await p.click('button:has-text("Send Message")');
    await p.waitForSelector('text=Invalid email format');
  });

  // Test contact form short message
  await test('Contact form short message', async (p) => {
    await p.goto('http://localhost:3000/contact', { waitUntil: 'networkidle' });
    await p.fill('input[name="name"]', 'Test');
    await p.fill('input[name="email"]', 'test@test.com');
    await p.selectOption('select[name="subject"]', 'feedback');
    await p.fill('textarea[name="message"]', 'Hi');
    await p.click('button:has-text("Send Message")');
    await p.waitForSelector('text=Message must be at least 10 characters');
  });

  // Test contact form success
  await test('Contact form success', async (p) => {
    await p.goto('http://localhost:3000/contact', { waitUntil: 'networkidle' });
    await p.fill('input[name="name"]', 'Test User');
    await p.fill('input[name="email"]', 'test@test.com');
    await p.selectOption('select[name="subject"]', 'feedback');
    await p.fill('textarea[name="message"]', 'This is a test message that is long enough.');
    await p.click('button:has-text("Send Message")');
    await p.waitForSelector('text=Message sent successfully');
  });

  // Test ELA Book Archive sort by latest
  await test('ELA Book Archive sort by latest', async (p) => {
    await p.goto('http://localhost:3000/tools/ela-book-archive', { waitUntil: 'networkidle' });
    await p.selectOption('select#sortBy', 'latest');
    await p.waitForTimeout(500);
  });

  // Test ELA Book Archive search
  await test('ELA Book Archive search', async (p) => {
    await p.goto('http://localhost:3000/tools/ela-book-archive', { waitUntil: 'networkidle' });
    await p.fill('input[placeholder="Search archive entries..."]', 'gatsby');
    await p.waitForTimeout(500);
  });

  // Test ELA Book Discussion topic search
  await test('ELA Book Discussion topic search', async (p) => {
    await p.goto('http://localhost:3000/tools/ela-book-discussion', { waitUntil: 'networkidle' });
    await p.click('button:has-text("View All Topics")');
    await p.fill('input[id="topic-search"]', 'gatsby');
    await p.waitForSelector('text=Themes in The Great Gatsby');
  });

  // Test Essay Library reset copy (first submit an essay)
  await test('Essay Library reset copy', async (p) => {
    await p.goto('http://localhost:3000/tools/essay-feedback', { waitUntil: 'networkidle' });
    await p.fill('textarea[placeholder*="Share your essay"]', 'Test essay for reset copy test.');
    await p.click('button:has-text("Submit for Feedback")');
    await p.waitForSelector('text=Your essay excerpt has been queued');

    await p.goto('http://localhost:3000/tools/essay-feedback/essays', { waitUntil: 'networkidle' });
    await p.waitForSelector('text=Test essay for reset copy test');
    await p.click('button:has-text("Test essay for reset copy test")');
    await p.fill('textarea[placeholder*="Explain your edits"]', 'Some feedback');
    await p.click('button:has-text("Reset copy")');
    const value = await p.inputValue('textarea[placeholder*="Explain your edits"]');
    if (value !== '') throw new Error('Copy not reset');
  });

  // Test 404 page
  await test('404 page', async (p) => {
    const response = await p.goto('http://localhost:3000/nonexistent-page', { waitUntil: 'networkidle' });
    if (response.status() !== 404) throw new Error('Expected 404');
  });

  // Test invalid tool ID
  await test('Invalid tool ID', async (p) => {
    const response = await p.goto('http://localhost:3000/tools/nonexistent-tool', { waitUntil: 'networkidle' });
    if (response.status() !== 404) throw new Error('Expected 404 for invalid tool');
  });

  // Test perspectives page without topic
  await test('Perspectives page no topic', async (p) => {
    await p.goto('http://localhost:3000/tools/ela-book-discussion/perspectives', { waitUntil: 'networkidle' });
    await p.waitForSelector('text=Please open the ELA Book Discussion');
  });

  await browser.close();

  console.log('\n=== EDGE CASE TEST RESULTS ===');
  console.log(`Passed: ${results.passed.length}`);
  console.log(`Failed: ${results.failed.length}`);
  console.log(`Console Errors: ${errors.length}`);

  if (results.passed.length > 0) {
    console.log('\n--- PASSED ---');
    results.passed.forEach(r => console.log(`✓ ${r}`));
  }

  if (results.failed.length > 0) {
    console.log('\n--- FAILED ---');
    results.failed.forEach(r => console.log(`✗ ${r}`));
  }

  if (errors.length > 0) {
    console.log('\n--- CONSOLE ERRORS ---');
    errors.forEach(e => console.log(`! ${e}`));
  }

  return { results, errors };
}

edgeCaseTests().then(({ results, errors }) => {
  if (results.failed.length > 0 || errors.length > 0) {
    process.exit(1);
  }
  process.exit(0);
}).catch(e => {
  console.error('Edge case tests crashed:', e);
  process.exit(1);
});