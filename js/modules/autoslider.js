<<<<<<< HEAD
export async function AutoSlider(seconds){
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
       // Create the slides and show the first image initially.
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
       const dotContainer=document.createElement("div");
       dotContainer.classList.add("dots");

       slides.forEach((slide,index)=>{
        const dot=document.createElement("button");
        dot.type="button";
        dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
        dot.classList.add("dot");

        dot.addEventListener("click",()=>{
            showSlide(index);
        })
        dotContainer.appendChild(dot);
       })
       container.appendChild(dotContainer);
       const dots=dotContainer.querySelectorAll(".dot");

       let currentIndex=0;
    function showSlide(index) {
        currentIndex = index;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
            dot.setAttribute("aria-current", String(i === index));
        });
        
    }

    showSlide(0);

            // Automatically move to the next slide.
    if (slides.length > 1) {
        setInterval(() => {
            showSlide((currentIndex + 1) % slides.length);
        }, seconds);
    }

    }catch(error){
        console.error("Couldn't display slider");
    }
=======
export async function AutoSlider(seconds){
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
       // Create the slides and show the first image initially.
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
       const dotContainer=document.createElement("div");
       dotContainer.classList.add("dots");

       slides.forEach((slide,index)=>{
        const dot=document.createElement("button");
        dot.type="button";
        dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
        dot.classList.add("dot");

        dot.addEventListener("click",()=>{
            showSlide(index);
        })
        dotContainer.appendChild(dot);
       })
       container.appendChild(dotContainer);
       const dots=dotContainer.querySelectorAll(".dot");

       let currentIndex=0;
    function showSlide(index) {
        currentIndex = index;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
            dot.setAttribute("aria-current", String(i === index));
        });
        
    }

    showSlide(0);

            // Automatically move to the next slide.
    if (slides.length > 1) {
        setInterval(() => {
            showSlide((currentIndex + 1) % slides.length);
        }, seconds);
    }

    }catch(error){
        console.error("Couldn't display slider");
    }
>>>>>>> 5c5ee8e6da83f21de9a0be77c50b8a0d760bde23
}