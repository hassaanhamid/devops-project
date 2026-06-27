const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const TransactionPage = require('../pages/TransactionPage');

const loginData = require('../testData/loginData.json');
const txnData = require('../testData/transactions.json');

require('./hooks');

const user = loginData.validUsers[0];
const txn1 = txnData.validTransactions[0];
const txn2 = txnData.validTransactions[1];

// value conversion helper line: for example: "$1,234.56" -> 1234.56
function parseBalance(text) {
  return parseFloat(text.replace(/[^0-9.-]/g, ''));
}


// 
// SECOND VALID RECEIVER
// 

test('Transaction B - user can send payment to a second valid receiver', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const transaction = new TransactionPage(page);

  await login.goto();
  await login.login(user.username, user.password);
  await dashboard.waitForLoad();

  await transaction.openNewTransaction();

  const found = await transaction.selectUser(txn2.receiver);
  expect(found).toBeTruthy();

  await transaction.enterAmount(txn2.amount);
  await transaction.enterNote(txn2.note);

  const sent = await transaction.sendPayment();
  expect(sent).toBeTruthy();

  await expect(transaction.createAnotherBtn).toBeVisible();

});


// 
// BALANCE DECREASES CORRECTLY
// 

test('Transaction B - balance decreases by the correct amount after payment', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const transaction = new TransactionPage(page);

  await login.goto();
  await login.login(user.username, user.password);
  await dashboard.waitForLoad();

  const balanceBefore = parseBalance(await dashboard.getBalance());

  await transaction.openNewTransaction();

  const found = await transaction.selectUser(txn1.receiver);
  expect(found).toBeTruthy();

  await transaction.enterAmount(txn1.amount);
  await transaction.enterNote(txn1.note);

  const sent = await transaction.sendPayment();
  expect(sent).toBeTruthy();

  await expect(transaction.createAnotherBtn).toBeVisible();

  await page.goto('/');
  await dashboard.waitForLoad();

  //  Balance update takes time, retry till updated.
  await expect.poll(async () => {
    return parseBalance(await dashboard.getBalance());
  }, {
    message: 'Waiting for balance to reflect the new payment',
    timeout: 10000
  }).toBeCloseTo(balanceBefore - txn1.amount, 2);

});


// 
// NON-EXISTENT USER SEARCH
// 

test('Transaction B - searching for a non-existent user returns no results', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const transaction = new TransactionPage(page);

  await login.goto();
  await login.login(user.username, user.password);
  await dashboard.waitForLoad();

  await transaction.openNewTransaction();

  const found = await transaction.selectUser('Zzzznonexistentuser123');

  expect(found).toBeFalsy();

});


// 
// NOTE FIELD IS REQUIRED
// 

test('Transaction B - submit button stays disabled when note is left empty', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const transaction = new TransactionPage(page);

  await login.goto();
  await login.login(user.username, user.password);
  await dashboard.waitForLoad();

  await transaction.openNewTransaction();

  const found = await transaction.selectUser(txn1.receiver);
  expect(found).toBeTruthy();

  await transaction.enterAmount(txn1.amount);
  // note intentionally left empty

  const sent = await transaction.sendPayment();

  expect(sent).toBeFalsy();
  await expect(transaction.submitBtn).toBeDisabled();

});


// 
// DECIMAL AMOUNT
// 

test('Transaction B - decimal amount is processed successfully', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const transaction = new TransactionPage(page);

  await login.goto();
  await login.login(user.username, user.password);
  await dashboard.waitForLoad();

  await transaction.openNewTransaction();

  const found = await transaction.selectUser(txn2.receiver);
  expect(found).toBeTruthy();

  await transaction.enterAmount('12.50');
  await transaction.enterNote('Decimal amount test');

  const sent = await transaction.sendPayment();
  expect(sent).toBeTruthy();

  await expect(transaction.createAnotherBtn).toBeVisible();

});


// 
// BACK-TO-BACK TRANSACTIONS
//

test('Transaction B - user can send two payments back-to-back in the same session', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const transaction = new TransactionPage(page);

  await login.goto();
  await login.login(user.username, user.password);
  await dashboard.waitForLoad();

  // First payment
  await transaction.openNewTransaction();

  let found = await transaction.selectUser(txn1.receiver);
  expect(found).toBeTruthy();

  await transaction.enterAmount(txn1.amount);
  await transaction.enterNote(txn1.note);

  let sent = await transaction.sendPayment();
  expect(sent).toBeTruthy();

  await expect(transaction.createAnotherBtn).toBeVisible();

  // Second payment, via "Create Another Transaction"
  const reopened = await transaction.createAnotherTransaction();
  expect(reopened).toBeTruthy();

  found = await transaction.selectUser(txn2.receiver);
  expect(found).toBeTruthy();

  await transaction.enterAmount(txn2.amount);
  await transaction.enterNote(txn2.note);

  sent = await transaction.sendPayment();
  expect(sent).toBeTruthy();

  await expect(transaction.createAnotherBtn).toBeVisible();

});