import { BasePage } from './BasePage.js'
import {Page,Locator, expect} from '@playwright/test';

export class HomePage extends BasePage
{
    //Crete locators reference variables as  private
    private readonly headers:Locator
    private readonly searchBox:Locator
    private readonly searchButton:Locator
    private readonly logoutLink:Locator

constructor(page:Page) //Constructor of HomePage class
{
    super(page); //Call the constructor of BasePage class to initialize the page object
    this.headers=page.locator("h2");
    this.searchBox=page.getByPlaceholder("Search");
    this.searchButton=page.locator("//button[@class='btn btn-light btn-lg']");    
    this.logoutLink=page.locator("//a[text()='Reward Points']");
}

//Public Action Methods :

async getHomePageTitle():Promise<string>
{
    return await this.page.title();
}

async getTextOfHeaders():Promise<string[]>
{
    let headerList:string[] = await this.headers.allInnerTexts();
    return headerList;
}

async isLogoutLinkAvailable(): Promise<boolean>
{
     return await this.logoutLink.isVisible();
}

async isSearchButtonEnabled():Promise<boolean>
{
    return await this.searchButton.isEnabled();    
}

async isSearchBoxEditable():Promise<boolean>
{
    return await this.searchBox.isEditable();
}

async doSearch(searchText : string)
{
    console.log(`Search for the product : ${searchText}`);

    await this.searchBox.fill(searchText);
    this.searchButton.click();
}

}