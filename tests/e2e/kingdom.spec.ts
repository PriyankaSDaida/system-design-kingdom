import { expect, test } from "@playwright/test";
test("explores a landmark and survives a failure", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "The First Request" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "The Crystal Vault Primary Database" })
    .click();
  await page.getByRole("button", { name: "Break the system" }).click();
  await expect(
    page.getByText("The Crystal Vault is unreachable"),
  ).toBeVisible();
});
