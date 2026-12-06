import { BasePage } from './BasePage.js'
import {Page,Locator, expect} from '@playwright/test';

export class SearchResultsPage extends BasePage

{
    //Crete locators reference variables as  private
    // private readonly productHeaders:Locator
    // private readonly productImage:Locator
    // private readonly productMetaData:Locator // information of the product
    // private readonly productPrice:Locator
    private readonly resultsHeader:Locator
    private readonly searchResults:Locator

    constructor(page: Page)
    {
        super(page);
        this.resultsHeader = page.locator("h1");
        this.searchResults = page.locator("div.product-thumb");
       
    }

    async searchResultsPageHeader():Promise<string>
    {
        return await this.resultsHeader.innerText();
    }

    async searchResultsCount() : Promise<number>
    {
        return await this.searchResults.count();
    }

    async selectAndClickProduct(productName: string) : Promise<void>
    {
        let productLocator:Locator = this.page.getByRole('link' , {name:productName, exact:true}).first();

        console.log(`clicking on the Product : ${productName}`);

        await productLocator.click();
    }
}