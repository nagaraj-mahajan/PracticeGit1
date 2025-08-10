import {Page, Locator} from "@playwright/test";

export class searchPage{

    readonly page:Page;
    readonly mrkID:Locator;
    readonly mrkType:Locator;
    readonly proceedButton:Locator;

    readonly st_dt:Locator;
    readonly stay:Locator;
    readonly depart_from:Locator;
    readonly return_to:Locator;
    readonly country:Locator;
    readonly accom:Locator;
    readonly searchButton:Locator;


    constructor(page:Page){
        this.page=page;
        // this.mrkID=page.locator("#I_S1_MKT_ID",{hasText:'In House (£)'});
        // this.mrkType=page.locator("I_S1_AMT",{hasText: 'Advanced'});
        this.proceedButton=page.locator("//div[contains(@class,'at-form-control-group labelled')]/following-sibling::button[1]");

        this.st_dt=page.locator("//div[@id='start-date']//input[1]");
        this.stay=page.locator("//input[@id='NONIGHTS']");
        this.depart_from=page.locator("#DP_CD")
        this.return_to=page.locator("#AR_CD");
        this.country=page.locator("select[name='CTY1_ID']");
        this.accom=page.locator("#STC_CD")
        this.searchButton=page.locator(".btn.at-btn.at-btn-primary.at-footer-btn");
    }

    async searchMrk(){
        // await this.mrkID.click();
        // await this.mrkType.click();
        await this.proceedButton.click();
        await this.page.waitForTimeout(5000);
    }

    async advSearch(){
        await this.st_dt.clear();
        await this.st_dt.fill("10-09-2025");
        await this.stay.fill("7");
        await this.depart_from.fill("LGW");
        await this.return_to.clear();
        await this.return_to.fill("LGW");
        await this.country.selectOption({value:"16811"});
        await this.searchButton.click();
        await this.page.waitForTimeout(5000);
    }

}