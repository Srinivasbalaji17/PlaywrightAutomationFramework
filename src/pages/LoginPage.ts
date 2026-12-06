import {Page,Locator, expect} from '@playwright/test';
import { BasePage } from './BasePage.js'
import {CsvHelper} from '../Utils/csvUtils.js'


export class LoginPage extends BasePage
{
    //Crete locators reference variables as  private
    private readonly emailID:Locator
    private readonly password:Locator
    private readonly loginButton:Locator
    private readonly forgotPasswordLink:Locator
    private readonly logo:Locator
    private readonly loginErrorMessage:Locator

    constructor(page:Page)
    {
        super(page);
        this.emailID=page.locator("//input[@id='input-email']")
        this.password=page.locator("//input[@id='input-password']")
        this.loginButton=page.locator("//button[@class='btn btn-primary']")
        this.forgotPasswordLink=page.locator("(//a[text()='Forgotten Password'])[1]")
        this.logo=page.locator('img')
        this.loginErrorMessage=page.locator('.alert.alert-danger.alert-dismissible')
    }

    //Public Action Methods :

    async gotoLoginPage()
    {
        await this.page.goto("en-gb?route=account/login");
    }

    async getLoginPageTitle():Promise<string>
    {
        return await this.page.title();
    }

    async isForgotPasswordLinkAvailable():Promise<boolean>
    {
        return this.forgotPasswordLink.isVisible();
    }

    async login(userName:string, password:string)
    {
        await this.emailID.fill(userName);
        await this.password.fill(password);
        await this.loginButton.click();        
        
    }

    async getPageErrorMessage():Promise<string>
    {
        let loginErrorMessage = await this.loginErrorMessage.innerText();
        return loginErrorMessage;
    }

}