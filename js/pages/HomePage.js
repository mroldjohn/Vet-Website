import  {AutoSlider} from "../modules/autoslider.js";
export function HomePage(){
    const homepageContainer=document.getElementById("main");
    if(!homepageContainer){
        console.error("No home page found");
        return;
    }
    homepageContainer.classList.add("home-page");

// Hero
    const heroSection=document.createElement("div");
    heroSection.classList.add("hero");
    const image=document.createElement("img");
    image.src="./assets/pictures/image4.jpg";
    heroSection.appendChild(image);
    homepageContainer.appendChild(heroSection);

// autoslider
    const autoaliderContainer=document.createElement("div");
    autoaliderContainer.id="auto-slider";
    homepageContainer.appendChild(autoaliderContainer);
    AutoSlider(4000);
}