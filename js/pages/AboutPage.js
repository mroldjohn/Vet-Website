export function AboutPage(){
    const aboutpageContainer=document.getElementById("about-main");
    if(!aboutpageContainer){
        console.error("No about page found");
        return;
    }
    aboutpageContainer.classList.add("page");
}