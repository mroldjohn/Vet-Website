<<<<<<< HEAD
export async function Autoslider(){
    const container=document.getElementById("auto-slider");
    if(!container){
        console.error("No slide found");
        return;
    }
    container.classList.add('m-0','width-100','height-400',"overflow-hid",'pos-rel');
    try{
        const response=await fetch("./data/slider.json");
        if(!response.ok){
            throw new Error(`Couldnt load info: ${response.status}`);   
        }
        const pictures=await response.json();
       if(!Array.isArray(pictures)||pictures.length===0){
            return;
       }
       pictures.forEach((picture,index)=>{
        const img=document.createElement("img");
        img.src=picture.image;
        img.alt=picture.alt;
        img.classList.add("slide");
        if(index===0){
            img.classList.add("active")
        }
        container.appendChild(img);
       })
       const slides=container.querySelectorAll(".slide");
       let currentIndex=0;

       setInterval(()=>{
        slides[currentIndex].classList.remove("active");
        currentIndex=(currentIndex+1)%slides.length;
        slides[currentIndex].classList.add("active");
       },4000);

    }catch(error){
        console.error("Couldn't display slider");
    }
=======
export async function Autoslider(){
    const container=document.getElementById("auto-slider");
    if(!container){
        console.error("No slide found");
        return;
    }
    container.classList.add('m-0','width-100','height-400',"overflow-hid",'pos-rel');
    try{
        const response=await fetch("./data/slider.json");
        if(!response.ok){
            throw new Error(`Couldnt load info: ${response.status}`);   
        }
        const pictures=await response.json();
       if(!Array.isArray(pictures)||pictures.length===0){
            return;
       }
       pictures.forEach((picture,index)=>{
        const img=document.createElement("img");
        img.src=picture.image;
        img.alt=picture.alt;
        img.classList.add("slide");
        if(index===0){
            img.classList.add("active")
        }
        container.appendChild(img);
       })
       const slides=container.querySelectorAll(".slide");
       let currentIndex=0;

       setInterval(()=>{
        slides[currentIndex].classList.remove("active");
        currentIndex=(currentIndex+1)%slides.length;
        slides[currentIndex].classList.add("active");
       },4000);

    }catch(error){
        console.error("Couldn't display slider");
    }
>>>>>>> 5c5ee8e6da83f21de9a0be77c50b8a0d760bde23
}