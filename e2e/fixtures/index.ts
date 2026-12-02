import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { DropdownPage } from '../pages/the-internet/dropdown.page';
import { CheckboxesPage } from '../pages/the-internet/checkboxes.page';
import { SliderPage } from '../pages/the-internet/slider.page';
import { TablesPage } from '../pages/the-internet/tables.page';
import { DialogsPage } from '../pages/the-internet/dialogs.page';
import { UploadPage } from '../pages/the-internet/upload.page';
import { DownloadPage } from '../pages/the-internet/download.page';
import { WindowsPage } from '../pages/the-internet/windows.page';
import { IframePage } from '../pages/the-internet/iframe.page';
import { DynamicLoadingPage } from '../pages/the-internet/dynamic-loading.page';
import { AddRemoveElementsPage } from '../pages/the-internet/add-remove-elements.page';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  dropdownPage: DropdownPage;
  checkboxesPage: CheckboxesPage;
  sliderPage: SliderPage;
  tablesPage: TablesPage;
  dialogsPage: DialogsPage;
  uploadPage: UploadPage;
  downloadPage: DownloadPage;
  windowsPage: WindowsPage;
  iframePage: IframePage;
  dynamicLoadingPage: DynamicLoadingPage;
  addRemoveElementsPage: AddRemoveElementsPage;
};

type Auto = {
  seedFaker: void;
};

function hash(text: string): number {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export const test = base.extend<Pages & Auto>({
  seedFaker: [
    async ({}, use, testInfo) => {
      faker.seed(hash(testInfo.titlePath.join(' > ')));
      await use();
    },
    { auto: true },
  ],
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    const inventory = new InventoryPage(page);
    await inventory.open();
    await use(inventory);
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  dropdownPage: async ({ page }, use) => {
    const dropdown = new DropdownPage(page);
    await dropdown.open();
    await use(dropdown);
  },
  checkboxesPage: async ({ page }, use) => {
    const checkboxes = new CheckboxesPage(page);
    await checkboxes.open();
    await use(checkboxes);
  },
  sliderPage: async ({ page }, use) => {
    const slider = new SliderPage(page);
    await slider.open();
    await use(slider);
  },
  tablesPage: async ({ page }, use) => {
    const tables = new TablesPage(page);
    await tables.open();
    await use(tables);
  },
  dialogsPage: async ({ page }, use) => {
    const dialogs = new DialogsPage(page);
    await dialogs.open();
    await use(dialogs);
  },
  uploadPage: async ({ page }, use) => {
    const upload = new UploadPage(page);
    await upload.open();
    await use(upload);
  },
  downloadPage: async ({ page }, use) => {
    const download = new DownloadPage(page);
    await download.open();
    await use(download);
  },
  windowsPage: async ({ page }, use) => {
    const windows = new WindowsPage(page);
    await windows.open();
    await use(windows);
  },
  iframePage: async ({ page }, use) => {
    const iframe = new IframePage(page);
    await iframe.open();
    await use(iframe);
  },
  dynamicLoadingPage: async ({ page }, use) => {
    const dynamic = new DynamicLoadingPage(page);
    await dynamic.open();
    await use(dynamic);
  },
  addRemoveElementsPage: async ({ page }, use) => {
    const elements = new AddRemoveElementsPage(page);
    await elements.open();
    await use(elements);
  },
});

export { expect };
