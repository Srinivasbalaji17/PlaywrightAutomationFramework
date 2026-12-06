import { test, expect } from '../src/fixtures/pageFixtures.js'

test.beforeEach(async ({ loginPage }) => {

    await loginPage.gotoLoginPage();
    await loginPage.login(process.env.USER_NAME!, process.env.PASSWORD!);
})

test('Home Page Title', async ({ homePage }) => {

    let homePageTitle = await homePage.getHomePageTitle();
    expect(homePageTitle).toBe("My Account");

})

test('Check Logout Link Available', async ({ homePage }) => {

    let isLogoutLinkAvailabe = await homePage.isLogoutLinkAvailable();
    expect(isLogoutLinkAvailabe).toBeTruthy();
})

test('Home Page Headers Text', async ({ homePage }) => {
    let homePageHeader = await homePage.getTextOfHeaders();
    expect.soft(homePageHeader).toHaveLength(3);
    expect.soft(homePageHeader).toEqual(["My Orders", "My Affiliate Account", "Newsletter"])
})

test('Check Search button Enabled', async ({ homePage }) => {
    let searchButtonEnaled = homePage.isSearchButtonEnabled();
    expect(searchButtonEnaled).toBeTruthy();

})