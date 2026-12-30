export function ServicesPage(){
    const servicespageContainer=document.getElementById("services-main");
    if(!servicespageContainer){
        console.error("No services page found");
        return;
    }
    servicespageContainer.classList.add("page");
}