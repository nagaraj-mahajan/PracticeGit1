import {Page, Locator} from "@playwright/test";
import { loginPage } from "./loginPage";
import { SrvRecord } from "dns";

export class homePage{

    readonly page:Page;
    readonly recallText: Locator;
    readonly recallButton:Locator;
    readonly makeBooking:Locator;
    readonly agentBooking:Locator;
    readonly locateBooking:Locator;
    readonly bookingMenu:Locator;
    readonly newBooking:Locator;
    

    constructor(page:Page){
        this.page=page;
        this.recallText=page.locator('#I_RES_RECALL');
        this.recallButton=page.locator("button.btn.at-btn.at-btn-primary.mt-3.w-100");
        this.makeBooking=page.locator(".btn.at-btn.at-btn-secondary.w-100",{hasText:'Make a Booking'});
        this.agentBooking=page.getByRole('button', { name: 'Make an Agent Booking' });
        this.locateBooking=page.getByRole('button', { name: 'Locate a Booking' });
        // this.bookingMenu=page.locator(".at-top-menu-item",{hasText:'Booking'});
        // this.newBooking=page.getByRole('link',{name: 'New Booking'});

    }

    async homePages(bookingRef:string){
        //  await this.recallText.fill(bookingRef);
        //  await this.page.waitForLoadState();
        //  await this.recallButton.click();
         await this.makeBooking.click();
         await this.page.waitForTimeout(5000);
        // await this.agentBooking.click();
        // await this.locateBooking.click();

        // await this.bookingMenu.click();
        // await this.page.waitForTimeout(2000);
        // await this.newBooking.click();


    }
    
   

}