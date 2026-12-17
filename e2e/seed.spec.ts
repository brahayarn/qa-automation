import { test } from './fixtures';
import { USERS } from './data/users';

test.use({ storageState: { cookies: [], origins: [] } });

test('seed', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
});
