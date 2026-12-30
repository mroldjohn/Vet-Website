export function ContactPage(){
    const contactspageContainer=document.getElementById("contact-main");
    if(!contactspageContainer){
        console.error("No contact page found");
        return;
    }
    contactspageContainer.classList.add("page");
}