import {Header} from "./components/header.js";
import {Footer} from "./components/footer.js";
    document.addEventListener("DOMContentLoaded",()=>{
    Header();
    Footer();
    const Page=window.location.pathname.split('/').pop();
    console.log("Page Name: ",Page);

    // if(Page==="index.html"){

    // }
})