import { test, expect } from '@playwright/test';

test('Verify NOUN e-Learn Platform functionality and take screenshots', async ({ page }) => {
  // Go to local dev server
  await page.goto('http://localhost:5173');

  // Verify dashboard title
  await expect(page.locator('text=Hello, Chidimma Adeleke')).toBeVisible();

  // Capture Dashboard screenshot
  await page.screenshot({ path: 'screenshot_dashboard.png', fullPage: true });

  // Navigate to PDF Library
  await page.click('button:has-text("PDF Library")');
  await expect(page.locator('h1:has-text("NOUN Courseware & PDF Library")')).toBeVisible();
  await page.screenshot({ path: 'screenshot_pdfs.png', fullPage: true });

  // Open PDF Viewer Modal
  await page.click('button:has-text("Read Online") >> nth=0');
  await expect(page.locator('text=Module Page 1')).toBeVisible();
  await page.screenshot({ path: 'screenshot_pdf_modal.png' });
  await page.click('button:has-text("Bookmark")');
  await page.click('button:has-text("Add Study Note")');

  // Close modal using specific close button
  await page.click('#btn-close-pdf');

  // Navigate to Quizzes
  await page.click('button:has-text("Quizzes")');
  await expect(page.locator('h1:has-text("NOUN Practice Quizzes")')).toBeVisible();

  // Select answer and test quiz runner
  await page.click('text=Separation of teacher and learner');
  await page.click('button:has-text("Next Question")');
  await page.click('text=Tutor-Marked Assignment');
  await page.click('button:has-text("Next Question")');
  await page.click('text=SQ3R method');
  await page.click('button:has-text("Submit Quiz")');

  await expect(page.locator('text=Quiz Completed!')).toBeVisible();
  await page.screenshot({ path: 'screenshot_quiz_results.png', fullPage: true });

  // Switch to Admin Portal
  await page.click('button:has-text("Switch to Admin Portal")');
  await page.click('button:has-text("Admin Panel")');
  await expect(page.locator('text=NOUN Admin & Management Portal')).toBeVisible();
  await page.screenshot({ path: 'screenshot_admin.png', fullPage: true });
});
