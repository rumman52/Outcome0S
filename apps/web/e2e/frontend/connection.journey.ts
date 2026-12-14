import { expect, test } from "@playwright/test";

test("the restored UI reads and changes the same FastAPI workspace", async ({
  page,
  context,
}) => {
  const api = context.request;
  expect((await api.get("/api/v1/dashboard")).status()).toBe(401);
  await page.goto("/login");
  await page.getByRole("button", { name: "Open sandbox workspace" }).click();
  await expect(page).toHaveURL("/dashboard");
  await expect(
    page.getByText("Dhaka Demo Commerce", { exact: true }),
  ).toBeVisible();
  expect(
    (await context.cookies()).find(
      (cookie) => cookie.name === "outcomeos_session",
    )?.httpOnly,
  ).toBe(true);
  await expect(page.getByText("Dhaka Thread Co.")).toHaveCount(0);
  await page.getByRole("link", { name: "Unified Inbox" }).first().click();
  await expect(page.getByText(/আপনার sage green linen set/)).toBeVisible();
  await page.getByRole("button", { name: "Approve sandbox order" }).click();
  await expect(
    page.getByText("Order confirmed", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Order confirmed", { exact: true }),
  ).toBeVisible();
  const evidence = await (await api.get("/api/v1/evidence")).json();
  expect(evidence.orders).toHaveLength(1);
  await page.goto("/dashboard/orders");
  await expect(
    page.getByText(evidence.orders[0].id, { exact: true }),
  ).toBeVisible();
  await page.goto("/dashboard/outcomes");
  await expect(page.getByText("Customer verification missing")).toBeVisible();
  await page.getByRole("button", { name: "Verify sandbox lead" }).click();
  await expect(page.getByText("Customer verification missing")).toHaveCount(0);
  await expect(page.getByText("COD settlement missing")).toBeVisible();
  await page.goto("/dashboard/analytics");
  await expect(page.getByText("৳490.00", { exact: true })).toBeVisible();
  await page.goto("/dashboard/rules");
  await expect(page.getByText(/Performance fee ৳150.00/)).toBeVisible();
  await page.goto("/dashboard/campaigns");
  await expect(page.getByText("৳200.00")).toBeVisible();
  await page.goto("/dashboard/copilot");
  await expect(page.getByText("Proposed reply · unsent")).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL("/login");
  expect((await api.get("/api/v1/dashboard")).status()).toBe(401);
  await page.goto("/dashboard");
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
});

test("a bad response never becomes sample data and a retry can recover", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/login");
  await page.getByRole("button", { name: "Open sandbox workspace" }).click();
  await expect(
    page.getByText("Dhaka Demo Commerce", { exact: true }),
  ).toBeVisible();
  await page.route("**/api/v1/dashboard", (route) =>
    route.fulfill({ json: { tenant: "broken" } }),
  );
  await page.reload();
  await expect(
    page.getByRole("alert").filter({ hasText: "unexpected" }),
  ).toContainText("The API returned an unexpected response.");
  await expect(page.getByText("Dhaka Thread Co.")).toHaveCount(0);
  await page.unroute("**/api/v1/dashboard");
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(
    page.getByText("Dhaka Demo Commerce", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "View sample layout" }).click();
  await expect(page.getByText("Executive Overview")).toBeVisible();
  await page.getByRole("button", { name: "Return to API data" }).click();
  await expect(
    page.getByText("Dhaka Demo Commerce", { exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
