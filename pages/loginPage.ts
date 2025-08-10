import {Page, Locator} from "@playwright/test"

export class loginPage{

   readonly page: Page;
   readonly userName: Locator;
   readonly Password: Locator;
   readonly LoginButton: Locator;

   constructor(page: Page){
        this.page=page;
        this.userName= page.locator('#Username');
        this.Password= page.locator('#Password');
        this.LoginButton= page.getByRole('button', { name: 'Login' });
      
   }

   async openAtcom(){
    await this.page.goto("https://anite-inhouse-st5.thomsonuk.dnsroot.biz/ST5/Res/Login/Index?ReturnURL=%2FST5%2FRes%2F&redirected=true")
   }

   async loginPage(userNameVal:string, passwordVal: string){

    await this.userName.fill(userNameVal);
    await this.Password.fill(passwordVal);
    await this.LoginButton.click();

   }


}