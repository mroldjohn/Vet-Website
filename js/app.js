import {Header} from "./components/header.js";
import { HomePage } from "./pages/HomePage.js";
import {Footer} from "./components/footer.js";
import { AboutPage } from "./pages/AboutPage.js";
import { ContactPage } from "./pages/ContactPage.js";
import { ServicesPage } from "./pages/ServicesPage.js";
    // Initialize the shared components after the document is ready.
    document.addEventListener("DOMContentLoaded",()=>{
    Header();
    Footer();
    const Page=window.location.pathname.split('/').pop();
    console.log("Page Name: ",Page);

    if(Page==="index.html"||Page===""){
        HomePage();    
    }
    if(Page==="about.html"){
        AboutPage();    
    }
    if(Page==="contact.html"){
        ContactPage();    
    }
    if(Page==="services.html"){
        ServicesPage();    
    }
})