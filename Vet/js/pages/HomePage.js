export function HomePage(){
    const homepageContainer=document.getElementById("main");
    if(!homepageContainer){
        console.error("No home page found");
    }

    homepageContainer.classList.add("home-page");
    
}