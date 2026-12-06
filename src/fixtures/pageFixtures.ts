import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js'
import { SearchResultsPage } from '../pages/SearchResultsPage.js'
export { expect } from '@playwright/test'

//Define the Type of Page Fixtures

type pageFixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
    searchResultsPage:SearchResultsPage;
}

export let test = baseTest.extend<pageFixtures>({

    loginPage: async ({ page }, use) => {

        let loginPage = new LoginPage(page);  // Object creation
        await use(loginPage); // use is the callback function which calls the loginpage

    },

    homePage: async ({ page }, use) => {

        let homePage = new HomePage(page);
        await use(homePage);

    },

    searchResultsPage: async ({ page }, use) => {

        let searchResultsPage = new SearchResultsPage(page);
        await use(searchResultsPage);

    },



})

