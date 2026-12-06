import { SearchResultsPage } from 'src/pages/SearchResultsPage.js';
import { test, expect } from '../src/fixtures/pageFixtures.js'

test.beforeEach(async ({ loginPage }) => {

    await loginPage.gotoLoginPage();
    await loginPage.login(process.env.USER_NAME!, process.env.PASSWORD!);
})

test('verify search Functionality Header Text', async({homePage, searchResultsPage})=>
{
    await homePage.doSearch("macbook");

    let searchResults = await searchResultsPage.searchResultsPageHeader();

    expect(searchResults).toContain("Search - macbook");


})

test('verify Search Functionality Results Count', async ({homePage,searchResultsPage})=>
{
    await homePage.doSearch("mac book");
    let searchcount = await searchResultsPage.searchResultsCount();
    expect(searchcount).toBeGreaterThan(0);
})

