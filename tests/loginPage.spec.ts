
// import { test, expect } from '@playwright/test'
// import { LoginPage } from '../src/pages/LoginPage.js';
// import { HomePage } from '../src/pages/HomePage.js';

// let lp: LoginPage;
// let hp: HomePage;

import { CsvHelper } from 'src/Utils/csvUtils.js';
import { test, expect } from '../src/fixtures/pageFixtures.js'
import { LoginPage } from 'src/pages/LoginPage.js';


test.beforeEach(async ({ loginPage }) => {

    await loginPage.gotoLoginPage();

})

test('Login Page test', async ({ loginPage }) => {
    let title = await loginPage.getLoginPageTitle();
    expect(title).toBe("Account Login");
})

test('Forgot Password Link visible', async ({ loginPage }) => {
    let isForgotPasswordAvailable = await loginPage.isForgotPasswordLinkAvailable();
    expect(isForgotPasswordAvailable).toBeTruthy();

})

test('Login with valid Credentials', async ({ loginPage }) => {
    await loginPage.login(process.env.USER_NAME!, process.env.PASSWORD!);

})

//Assertions are used to validate the expected results with actual results. If the expected result is not equal to actual result then the test will fail.

test('Home Page Title', async ({ loginPage, homePage }) => {
    await loginPage.login(process.env.USER_NAME!, process.env.PASSWORD!);
    let searchbtnenabled = await homePage.isSearchButtonEnabled();
    expect(searchbtnenabled).toBeTruthy();

})

//Negative testing using CSV file data

let testData = CsvHelper.readCsv("src/testData/loginData.csv");

// for(let data of testData)
// {
// test(`Negative login with userName : ${data.userName} and password : ${data.password}`, async({ loginPage })=>
// {
//     await loginPage.login(data.userName,data.password);
//     let errorMessage = await loginPage.getPageErrorMessage();
//     expect(errorMessage).toBe(" Warning: No match for E-Mail Address and/or Password.");
// })

// }