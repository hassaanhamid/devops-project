require('./hooks');
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const DataParser = require('../utils/DataParser');

const data = DataParser.read('./testData/loginData.json');

test('Dashboard loads and shows user info', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await login.goto();
  await login.login(
    data.validUsers[0].username,
    data.validUsers[0].password
  );

  console.log('[INFO] Dashboard loaded');

  const name = await dashboard.getUserName();
  const balance = await dashboard.getBalance();

  
  expect(name).toContain(data.validUsers[0].displayName);

  expect(balance).toBeTruthy();
});