import {Header} from "./components/header.js";
import { HomePage } from "./pages/HomePage.js";
import {Footer} from "./components/footer.js";
    // Initialize the shared components after the document is ready.
    document.addEventListener("DOMContentLoaded",()=>{
    Header();
    Footer();
    const Page=window.location.pathname.split('/').pop();
    console.log("Page Name: ",Page);

    if(Page==="index.html"){
        HomePage();    }
})