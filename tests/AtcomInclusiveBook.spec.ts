import {test} from "@playwright/test";
import {loginPage} from "../pages/loginPage";
import {homePage} from"../pages/homePage";
import { searchPage } from "../pages/searchPage";



test("Atcom Login page", async({page})=>{
const loginObject = new loginPage(page);
const homeObject = new homePage(page);
const searchObject = new searchPage(page);
await loginObject.openAtcom();
await loginObject.loginPage("nagraj","AtcomUserTEST0190");
await homeObject.homePages("29041661");
await searchObject.searchMrk();
await searchObject.advSearch();

})
