const { test, expect, selectors } = require("@playwright/test");

test("Browser Context Playwright Test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const username = page.locator("#username");
  const signIn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.locator("#username").fill("rahulshetty");
  await page.locator("[type='password']").fill("Learning@830$3mK2");
  await page.locator("#signInBtn").click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");
  await username.fill("");
  username.fill("rahulshettyacademy");
  await signIn.click();
  console.log(await cardTitles.first().textContent());
  console.log(await cardTitles.nth(1).textContent());
  const allTitles = await cardTitles.allTextContents();
  console.log(allTitles);
});

test("Page Rahul Shetty Shopping Registration Playwright Test", async ({
  page,
}) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator(".btn1").click();
  await page.locator("#firstName").fill("John");
  await page.locator("#lastName").fill("Doe");
  await page.locator("#userEmail").fill("John.does@gmail.com");
  await page.locator("#userMobile").fill("9876543210");
  await page.locator("#userPassword").fill("John@1234");
  await page.locator("#confirmPassword").fill("John@1234");
  console.log("Filled all details");
  await page.locator("[type='checkbox']").click();
  await page.locator("#login").click();
  console.log("registration done");
});
test("Page Rahul Shetty Shopping Demo Playwright Test", async ({ page }) => {
  const cardTest = page.locator(".card-body b");
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill("John.does@gmail.com");
  await page.locator("#userPassword").fill("John@1234");
  await page.locator("#login").click();
  console.log("Login successful");
  // await page.waitForLoadState('networkidle');
  await cardTest.first().waitFor();
  console.log(await cardTest.allTextContents());
  // console.log(await cardTest.nth(2).textContent());
});

test("UI Controls", async ({ page }) => {
  const username = page.locator("#username");
  const signIn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");
  const dropdown = page.locator("select.form-control");
  const documentLink = page.locator("a[href*='documents-request']");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[type='password']").fill("Learning@830$3mK2");
  await dropdown.selectOption("consult");

  await page.locator("span.checkmark").nth(1).click();
  await page.locator("#okayBtn").click();
  console.log(await page.locator("span.checkmark").nth(1).isChecked());
  await expect(page.locator("span.checkmark").nth(1)).toBeChecked();
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();

  await expect(documentLink).toHaveAttribute("class", "blinkingText");

  // await page.pause();
  // await page.locator("#signInBtn").click();
});

test("Child Window Handle", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const username = page.locator("#username");
  const documentLink = page.locator("a[href*='documents-request']");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    documentLink.click(),
  ]);

  const text = await newPage.locator(".red").textContent();
  console.log(text);

  const arrayText = text.split("@")[1];
  const domainText = arrayText.split(" ")[0];

  await username.fill(domainText);
  await page.pause();
  console.log(await username.inputValue());

  // await page.pause();
  // await page.locator("#signInBtn").click();
});

test("Client app login", async ({ page }) => {
  const email = "John.does@gmail.com";
  const productName = "ZARA COAT 3";
  const products = page.locator(".card-body");
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill("John@1234");
  await page.locator("#login").click();
  console.log("Login successful");
  await page.waitForLoadState("networkidle");
  // await page.waitForLoadState('networkidle');
  await products.locator("b").first().waitFor();
  const titles = await products.locator("b").allTextContents();
  console.log(titles);

  const count = await products.count();
  for (let i = 0; i < count; i++) {
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      await products.nth(i).locator("text= Add To Cart").click();
      break;
    }
  }
  // await page.pause();
  await page.locator("[routerlink*=cart]").click();
  await page.locator("div li").first().waitFor();
  const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  await expect(bool).toBeTruthy();
  await page.locator("text=Checkout").click();
  await page.locator("[placeholder*='Country']").pressSequentially("ind");
  const dropdown = page.locator(".ta-results");
  await dropdown.waitFor();
  const optionsCount = await dropdown.locator("button").count();
  for (let i = 0; i < optionsCount; i++) {
    const text = await dropdown.locator("button").nth(i).textContent();
    if (text.trim() === "India") {
      await dropdown.locator("button").nth(i).click();
      break;
    }
  }
  page.pause();
  await page.locator(".field [type='text']").nth(1).fill("123");
  await page.locator(".field [type='text']").nth(2).fill("John C");
  await page.locator(".field [type='text']").nth(3).fill("ABCF12");

  await expect(page.locator(".user__name  [type='text']").first()).toHaveText(
    email,
  );
  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toHaveText(
    " Thankyou for the order. ",
  );
  const orderId = await page.locator(".em-spacer-1 label").nth(1).textContent();
  console.log(orderId);
  await page.pause();
  await page.locator("[routerlink*='myorders']").first().waitFor();
  await page.locator("[routerlink*='myorders']").first().click();
  const orders = page.locator("[scope='row']");
  await orders.first().waitFor();
  const orderView = page.locator("text=View");
  const orderCount = await orders.count();

  for (let j = 0; j < orderCount; j++) {
    const actualOrderIdText = await orders.nth(j).textContent();

    if (orderId.includes(actualOrderIdText)) {
      console.log("order ID " + actualOrderIdText + " available in orders!!");
      await orderView.nth(j + 1).click();
      break;
    }
  }
});

test.only("Playwright Special Locators", async ({ page }) => {
  await page.goto("");
});
