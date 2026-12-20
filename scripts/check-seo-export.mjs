import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { chromium } from "playwright";

const local = "http://127.0.0.1:4173";
const canonicalRoot = "https://pitotshields.com";
const paths = ["/", "/aircraft-pitot-cover-guide/", "/privacy/"];
const exportPaths = ["out/index.html", "out/aircraft-pitot-cover-guide/index.html", "out/privacy/index.html"];
for (const path of exportPaths) assert.ok(statSync(path).size > 1_000, "Missing or empty export: " + path);
const sitemap = readFileSync("out/sitemap.xml", "utf8");
for (const path of paths) assert.ok(sitemap.includes("<loc>" + canonicalRoot + path + "</loc>"), "Missing sitemap path: " + path);
const robots = readFileSync("out/robots.txt", "utf8");
assert.match(robots, /Allow:\s*\//i);
assert.ok(robots.includes(canonicalRoot + "/sitemap.xml"));
console.log("PASS: static routes, sitemap and robots.txt");

const browser = await chromium.launch({headless: true});
try {
  const context = await browser.newContext({viewport: {width: 390, height: 844}});
  let mockedLeadRequests = 0;
  // Never transmit test inquiries, analytics or other external requests.
  await context.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === local) return route.continue();
    if (url.origin === "https://api.emailjs.com" && url.pathname === "/api/v1.0/email/send") {
      const headers = {"access-control-allow-origin": "*", "access-control-allow-headers": "content-type", "access-control-allow-methods": "POST,OPTIONS"};
      if (request.method() === "OPTIONS") return route.fulfill({status: 204, headers});
      const payload = JSON.parse(request.postData() || "{}");
      assert.equal(payload.service_id, "test-service");
      assert.equal(payload.template_id, "test-template");
      assert.equal(payload.user_id, "test-public");
      assert.equal(payload.template_params.company, "SEO Review Test");
      mockedLeadRequests++;
      return route.fulfill({status: 200, headers, contentType: "text/plain", body: "OK"});
    }
    return route.abort();
  });
  const page = await context.newPage();
  const titles = new Set();
  const descriptions = new Set();
  for (const path of paths) {
    const res = await page.goto(local + path, {waitUntil: "domcontentloaded"});
    assert.equal(res?.status(), 200, path);
    if (path === "/") {
      const consent = page.getByRole("dialog", {name: "Website analytics preferences"});
      await consent.waitFor({state: "visible", timeout: 10000});
      await consent.getByRole("button", {name: "Decline", exact: true}).click();
      await consent.waitFor({state: "hidden"});
      assert.equal(await page.evaluate(() => localStorage.getItem("dat_company_visitor_consent_v1")), "decline");
      console.log("PASS: declined optional visitor analytics before navigation");
    }
    const title = await page.title();
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    assert.ok(title && desc, "Missing metadata: " + path);
    titles.add(title); descriptions.add(desc);
    assert.equal(await page.locator('link[rel="canonical"]').count(), 1, path + " canonical count");
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), canonicalRoot + path);
    assert.ok(!(await page.locator('meta[name="robots"]').getAttribute("content"))?.includes("noindex"), path + " noindex");
    assert.equal(await page.locator("h1").count(), 1, path + " H1 count");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
    assert.equal(overflow, false, path + " mobile horizontal overflow");
    console.log("PASS: route, title, description, canonical, H1 and mobile horizontal overflow", path);
  }
  assert.equal(titles.size, 3, "Titles must be distinct");
  assert.equal(descriptions.size, 3, "Descriptions must be distinct");
  await page.goto(local + "/", {waitUntil: "networkidle"});
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent() || "{}");
  assert.deepEqual(data["@graph"].map(x => x["@type"]), ["Organization", "WebSite", "Product"]);
  assert.equal(data["@graph"][2].name, "PitotShield V2™ SmartCovers™");
  assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"), canonicalRoot + "/assets/img_1438-scaled.jpg");
  assert.equal(await page.locator('meta[name="twitter:card"]').getAttribute("content"), "summary_large_image");
  assert.equal(await page.locator("video").count(), 9);
  assert.ok(await page.locator('header img').count(), "Header logo missing");
  assert.ok(await page.locator('header img').first().evaluate(img => img.complete && img.naturalWidth > 0), "Header logo did not load");
  const demoDialog = page.locator("#demo-request-dialog");
  const heroButton = page.getByRole("button", {name: "Request a Live Demo", exact: true}).first();
  assert.equal(await demoDialog.isVisible(), false, "Demo form visible by default");
  assert.equal(await page.getByRole("textbox", {name: "Your name"}).count(), 0, "Inline demo fields visible");
  await heroButton.click();
  await demoDialog.waitFor({state: "visible"});
  assert.equal(await demoDialog.getByRole("textbox", {name: "Your name"}).count(), 1);
  assert.ok(await demoDialog.evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1;
  }), "Mobile demo dialog clipped");
  await page.keyboard.press("Escape");
  await demoDialog.waitFor({state: "hidden"});
  assert.ok(await heroButton.evaluate(el => document.activeElement === el), "Focus was not restored after Escape");
  console.log("PASS: mobile demo hidden initially, popup opens, fits viewport, Escape closes and restores focus");
  await page.getByRole("link", {name: "Read the aircraft pitot cover evaluation guide"}).click();
  await page.waitForURL("**/aircraft-pitot-cover-guide/");
  assert.match(await page.locator("h1").innerText(), /Aircraft pitot tube cover evaluation guide/i);
  assert.match(await page.locator("aside").innerText(), /backup, not a substitute/i);
  for (const anchor of ["resources", "demo", "roi", "contact"]) assert.equal(await page.locator('a[href="/#' + anchor + '"]').count(), 1, anchor);
  await page.getByRole("link", {name: "Request a live demonstration", exact: true}).click();
  await page.waitForURL("**/#contact");
  assert.equal(await page.locator("#contact").count(), 1);
  assert.equal(await demoDialog.isVisible(), false);
  await page.locator("#contact").getByRole("button", {name: "Request a Live Demo", exact: true}).click();
  await demoDialog.waitFor({state: "visible"});
  await demoDialog.getByRole("textbox", {name: "Your name"}).fill("Review Test");
  await page.getByRole("textbox", {name: "Work email"}).fill("review@example.com");
  await page.getByRole("textbox", {name: "Company"}).fill("SEO Review Test");
  await page.getByRole("button", {name: "Send Inquiry"}).click();
  await page.getByRole("status").getByText("Your inquiry was submitted successfully.").waitFor({timeout: 12000});
  assert.equal(mockedLeadRequests, 1, "Exactly one mocked inquiry");
  console.log("PASS: structured data, social previews, gallery, logo, guide navigation and mocked inquiry (no real contact)");
  await page.setViewportSize({width: 1440, height: 900});
  await page.goto(local + "/", {waitUntil: "networkidle"});
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2), false);
  assert.equal(await demoDialog.isVisible(), false);
  await heroButton.click();
  await demoDialog.waitFor({state: "visible"});
  await demoDialog.getByRole("button", {name: "Close demo request form"}).click();
  await demoDialog.waitFor({state: "hidden"});
  assert.ok(await heroButton.evaluate(el => document.activeElement === el), "Focus was not restored after closing");
  console.log("PASS: desktop homepage width, demo popup opens and closes");
} finally { await browser.close(); }
