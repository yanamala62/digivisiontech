import { test, expect } from '@playwright/test';

test.describe('Digivision Technologies React + Redux Site — Full E2E, Images, Routing & Responsive', () => {
  test('renders homepage with zero console errors, loaded images, exact colors, and #AccessControTimeAttendance_Product anchor', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/#AccessControTimeAttendance_Product', { waitUntil: 'networkidle' });

    await expect(page.getByTestId('site-header')).toBeVisible();
    await expect(page.getByTestId('hero-section')).toBeVisible();
    await expect(page.getByTestId('solutions-section')).toBeVisible();
    await expect(page.getByTestId('products-section')).toBeVisible();

    const acProductTab = page.getByTestId('product-tab-access-control-time-attendance');
    await expect(acProductTab).toHaveAttribute('aria-selected', 'true');

    // Wait for all images to finish loading, then verify none are broken
    const brokenImages = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              }),
        ),
      );
      return imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.alt || img.src.slice(0, 60));
    });
    expect(brokenImages).toEqual([]);

    const footerBg = await page.getByTestId('site-footer').evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(footerBg).toBe('rgb(10, 20, 36)');

    const bodyColor = await page.evaluate(() => getComputedStyle(document.body).color);
    expect(bodyColor).toBe('rgb(27, 42, 65)');

    const navQuoteBg = await page.getByTestId('nav-quick-inquiry').evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(navQuoteBg).toBe('rgb(108, 194, 74)');

    const viewAllBg = await page.getByTestId('view-all-products-btn').evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(viewAllBg).toBe('rgb(10, 107, 214)');

    const bodyFont = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(bodyFont.toLowerCase()).toContain('open sans');

    await expect(page).toHaveTitle(/Digivision Technologies/i);
    await expect(page.getByTestId('site-header').getByAltText('Digivision Technologies', { exact: true })).toBeVisible();
    await expect(page.getByTestId('site-footer')).toContainText('Digivision Technologies');
    await expect(page.getByTestId('site-footer')).toContainText('info@digivisiontechnologies.com');
    await expect(page.getByTestId('site-footer')).toContainText('contact@digivisiontechnologies.com');
    await expect(page.getByTestId('site-footer')).toContainText('support@digivisiontechnologies.com');
    await expect(page.getByTestId('site-footer')).toContainText('+91 94949 94834');
    await expect(page.getByTestId('site-footer')).toContainText('+91 86888 29129');
    await expect(page.getByTestId('site-footer')).toContainText('As Rao Nagar, Hyderabad');
    await expect(page.getByTestId('site-footer')).toContainText('East Godavari - 533249');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-catalogue-btn').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('Digivision_Technologies_Catalog.pdf');

    expect(errors).toEqual([]);
  });

  test('switches Solution and Product tabs and navigates carousels via Redux', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Go to slide 1' }).click();
    await page.getByRole('button', { name: 'Next hero slide' }).click();
    await expect(page.getByTestId('hero-section').locator('img')).toHaveAttribute('alt', /Make in India/i);

    // Verify all 4 hero slides render at the exact same image height
    const heroHeights: number[] = [];
    for (let i = 0; i < 4; i += 1) {
      await page.getByRole('button', { name: `Go to slide ${i + 1}` }).click();
      const box = await page.getByTestId('hero-section').locator('img').boundingBox();
      heroHeights.push(Math.round(box?.height || 0));
    }
    expect(new Set(heroHeights).size).toBe(1);

    // Verify hero auto-rotation advances off slide 1 when not hovered
    await page.getByRole('button', { name: 'Go to slide 1' }).click();
    await page.mouse.move(0, 0);
    await expect(page.getByRole('button', { name: 'Go to slide 2' })).toHaveClass(/is-active/, { timeout: 7000 });

    await page.getByTestId('solution-tab-access-control').click();
    await expect(page.getByTestId('solution-tab-access-control')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('solution-card-access-control-solution')).toBeVisible();

    await page.getByTestId('solution-tab-time-attendance').click();
    await expect(page.getByTestId('solution-card-time-attendance-solution')).toBeVisible();

    await page.getByTestId('solution-tab-telecom').click();
    await expect(page.getByTestId('solution-card-fixed-media-gateways')).toBeVisible();

    await page.getByTestId('solution-tab-wifi-networking').click();
    await expect(page.getByTestId('solution-tab-wifi-networking')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('solution-card-enterprise-office-wifi-solution')).toBeVisible();

    await page.getByTestId('product-tab-video-surveillance').click();
    await expect(page.getByTestId('product-tab-video-surveillance')).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('button', { name: 'next product slide' }).click();

    await page.getByTestId('product-tab-telecom').click();
    await expect(page.getByTestId('product-card-simado-gfx11-gsm-fct-gateway')).toBeVisible();

    await page.getByTestId('product-tab-wifi-networking').click();
    await expect(page.getByTestId('product-tab-wifi-networking')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('product-card-wifi7-ceiling-mount-access-points')).toBeVisible();
  });

  test('navigates from cards to Solution and Product detail pages with SVG diagrams', async ({ page }) => {
    await page.goto('/#AccessControTimeAttendance_Product');

    await page.getByTestId('product-card-cosec-argo-face-door-controllers').click();
    await expect(page).toHaveURL(/\/product\/cosec-argo-face-door-controllers\//);
    await expect(page.getByTestId('product-detail-page')).toBeVisible();
    await expect(page.getByTestId('product-interface-diagram')).toBeVisible();

    await page.getByTestId('diagram-tab-topology').click();
    await expect(page.getByTestId('product-interface-diagram')).toContainText('INTERFACE DIAGRAM (MODEL 210)');

    await page.locator('#Applications a', { hasText: 'Access Control' }).first().click();
    await expect(page).toHaveURL(/\/solution\/access-control-solution\//);
    await expect(page.getByTestId('solution-detail-page')).toBeVisible();
    await expect(page.getByTestId('architecture-diagram').first()).toBeVisible();

    await page.goto('/solution/centralized-video-surveillance-solution/', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('solution-detail-page')).toBeVisible();
    const cvsDiagSrc = await page.getByTestId('architecture-diagram').first().locator('img').getAttribute('src');
    expect(cvsDiagSrc).toContain('Centralized-IP-based-Video-Surveillance-Solutions-1.webp');
    const cvsBroken = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).length,
    );
    expect(cvsBroken).toBe(0);

    await page.goto('/product/project-series-bullet-ip-cameras/', { waitUntil: 'networkidle' });
    const bulletDiagSrc = await page.getByTestId('product-interface-diagram').locator('img').getAttribute('src');
    expect(bulletDiagSrc).toContain('Architure-Diagram-4.webp');
    const bulletBroken = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).length,
    );
    expect(bulletBroken).toBe(0);
  });

  test('opens Header MegaMenu, Search modal, and submits QuickInquiry via Redux', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Industries', exact: true }).click();
    await page.waitForFunction(() => {
      const imgs = Array.from(document.querySelectorAll('.mx-dropdown-link img'));
      return imgs.length > 0 && imgs.every((img) => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0);
    });

    await page.getByRole('button', { name: 'Solution', exact: true }).click();
    await expect(page.locator('.mx-mega-link img').first()).toBeVisible();
    await page.waitForFunction(() => {
      const imgs = Array.from(document.querySelectorAll('.mx-mega-link img'));
      return imgs.length > 0 && imgs.every((img) => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0);
    });
    const navIconsBroken = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.mx-mega-link img')).filter((i) => !i.complete || i.naturalWidth === 0).length,
    );
    expect(navIconsBroken).toBe(0);
    await page.locator('.mx-mega-sidebar').getByRole('button', { name: 'Access Control' }).click();
    await page.getByRole('button', { name: 'Elevator Access Control' }).click();
    await expect(page).toHaveURL(/\/solution\/elevator-access-control-solution\//);

    await page.getByRole('button', { name: 'Products', exact: true }).click();
    await page.locator('.mx-mega-sidebar').getByRole('button', { name: 'Access Control' }).click();
    await expect(page.locator('.mx-mega-links-grid')).not.toContainText(/COSEC|ETERNITY|SIMADO|SPARSH|VISIONPRO/);

    await page.getByTestId('nav-search-btn').click();
    await expect(page.getByTestId('search-modal')).toBeVisible();
    await page.getByTestId('search-modal-input').fill('Face and RFID');
    await page.locator('.mx-search-item', { hasText: 'Face and RFID Card-based Smart Door Controller' }).first().click();
    await expect(page).toHaveURL(/\/product\/cosec-argo-face-door-controllers\//);

    await page.getByTestId('nav-quick-inquiry').click();
    await expect(page).toHaveURL(/\/contact-us\//);
    await expect(page.getByTestId('contact-page')).toBeVisible();
  });

  test('verifies all major routes, Footer links, Newsletter, Contact page, and no Cookie banner', async ({ page }) => {
    const routes = [
      '/video-surveillance/',
      '/access-control/',
      '/time-attendance/',
      '/telecom/',
      '/industry/railway/',
      '/about-us/make-in-india/',
      '/partner/become-a-partner/',
      '/support/support-center/',
    ];

    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('main h1').first()).toBeVisible();
    }

    await page.goto('/');
    await expect(page.getByTestId('case-studies-section')).toHaveCount(0);
    await expect(page.getByTestId('experience-section')).toHaveCount(0);
    await expect(page.getByTestId('stats-media-section')).toContainText('Projects Delivered');
    await expect(page.getByTestId('stats-media-section')).toContainText('60+');
    await expect(page.getByTestId('stats-media-section')).toContainText('Happy Customers');
    await expect(page.getByTestId('stats-media-section')).not.toContainText('Videos');
    await expect(page.getByTestId('stats-media-section')).not.toContainText('Awards and Achievements');
    await expect(page.locator('.mx-legal-links a')).toHaveCount(0);
    await expect(page.locator('.mx-legal-links span')).toHaveCount(5);
    await expect(page.locator('.mx-footer-badges')).toHaveCount(0);
    await expect(page.getByTestId('client-projects-section').locator('.mx-logo-pill img')).toHaveCount(6);
    const projectsCarousel = page.getByTestId('client-projects-carousel');
    await expect(projectsCarousel).toBeVisible();
    await expect(projectsCarousel).toContainText('Otton Technologies Pvt Ltd');
    await expect(projectsCarousel).toContainText('Sri Sri Engineering Enterprises');
    await expect(projectsCarousel).toContainText('Sri K Chowder Reddy and Co');
    await expect(projectsCarousel).toContainText('Sree Craft');
    await expect(projectsCarousel).toContainText('Satcon Technologies Private Limited');
    await expect(projectsCarousel).toContainText('Y-Element Engineering');
    await expect(projectsCarousel).toContainText('Zenline Corporate Office');
    await expect(projectsCarousel).toContainText('Envato Lifestyle');
    await expect(projectsCarousel).toContainText('The Commissioner Of Health & Family Welfare');
    await expect(projectsCarousel).toContainText('Project Completed');
    await page.getByTestId('projects-autoplay-toggle').click();
    await expect(page.getByTestId('projects-autoplay-toggle')).toContainText('Paused');

    await expect(page.getByTestId('cookie-notice')).toHaveCount(0);

    const sentPayloads: string[] = [];
    await page.route(/formspree\.io\/f\/|api\.web3forms\.com\/submit/, async (route) => {
      sentPayloads.push(route.request().postData() || '');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, success: true, message: 'The form was submitted successfully.' }),
      });
    });

    await page.getByTestId('newsletter-email-input').fill('alerts@digivisiontech.com');
    await page.getByTestId('newsletter-consent-checkbox').check();
    await page.getByTestId('newsletter-submit-btn').click();
    await expect(page.getByTestId('newsletter-success')).toContainText('alerts@digivisiontech.com');
    expect(sentPayloads[0]).toContain('alerts@digivisiontech.com');

    await page.getByTestId('site-header').getByRole('link', { name: 'Contact Us' }).click();
    await expect(page).toHaveURL(/\/contact-us\//);
    const contactPage = page.getByTestId('contact-page');
    await expect(contactPage).toContainText('info@digivisiontechnologies.com');
    await expect(contactPage).toContainText('contact@digivisiontechnologies.com');
    await expect(contactPage).toContainText('support@digivisiontechnologies.com');
    await expect(contactPage).toContainText('+91 94949 94834');
    await expect(contactPage).toContainText('+91 86888 29129');
    await expect(contactPage).toContainText('As Rao Nagar, Hyderabad');
    await expect(contactPage).toContainText('East Godavari - 533249');
    await contactPage.locator('input[type="text"]').first().fill('Anita Patel');
    await contactPage.locator('input[type="email"]').fill('anita@example.com');
    await contactPage.locator('input[type="tel"]').fill('9988776655');
    await page.getByTestId('contact-submit-btn').click();
    await expect(page.getByTestId('contact-success')).toContainText('CNT-');
    expect(sentPayloads[1]).toContain('Anita Patel');
    expect(sentPayloads[1]).toContain('anita@example.com');
    expect(sentPayloads[1]).toContain('9988776655');
  });

  test('verifies responsive mobile layout with drawer menu and zero horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(hasOverflow).toBe(false);

    await page.getByRole('button', { name: 'Toggle navigation menu' }).click();
    await expect(page.getByTestId('mobile-drawer')).toBeVisible();
    await page.getByTestId('mobile-drawer').getByRole('button', { name: 'Contact Us' }).click();
    await expect(page).toHaveURL(/\/contact-us\//);
  });
});
