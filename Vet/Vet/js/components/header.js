<<<<<<< HEAD
export async function Header() {
    
    const headerContainer = document.getElementById("header");
        
    if (!headerContainer) {
        console.error("No header found");
        return;
    }

    headerContainer.classList.add("site-header");
    const topBarContainer=document.getElementById("top-bar");

    const topBar = document.createElement("div");
    topBar.classList.add("top-bar");

  try {
    const response = await fetch("./data/clinic-info.json");

    if (!response.ok) {
      throw new Error(`Couldn't load info: ${response.status}`);
    }

    const records = await response.json();
    const info = Array.isArray(records) ? records[0] : records;

    topBar.innerHTML = `
      <div class="top-bar__inner">
        <span>${info.schedule}</span>
        <div class="top-bar__links">
          <a href="mailto:${info.email}">✉ ${info.email}</a>
          <a href="${info.Facebook}" class="social-mark" aria-label="Facebook">f</a>
          <a href="${info.Instagram}" class="social-mark" aria-label="Instagram">◎</a>
        </div>
      </div>
    `;
  } catch (error) {
    console.error("Could not display footer information.", error);
  }
  topBarContainer.appendChild(topBar);
  const navRow = document.createElement("div");
  navRow.classList.add("nav-row");

  const logo = document.createElement("a");
  logo.classList.add("logo");
  logo.href = "./index.html";
  logo.textContent = "LOGO PH";
  logo.setAttribute("aria-label", "Veterinary clinic home");

  const nav = document.createElement("nav");
  nav.classList.add("nav-links");
  nav.setAttribute("aria-label", "Main navigation");

  try {
    const response = await fetch("./data/pages.json");

    if (!response.ok) {
      throw new Error(`Couldn't load pages.json: ${response.status}`);
    }

    const pages = await response.json();

    if (!Array.isArray(pages)) {
      throw new Error("pages.json must contain an array");
    }

    pages.forEach((page) => {
      const link = document.createElement("a");
      link.textContent = page.title;
      link.href = page.url;
      link.classList.add("nav-btn");
      nav.appendChild(link);
    });
  } catch (error) {
    console.error("Navigation links couldn't load.", error);
  }

  const topBtn = document.createElement("a");
  topBtn.classList.add("back-to-top");
  topBtn.href = "#top";
  topBtn.innerHTML = `
    <span class="back-to-top__icon" aria-hidden="true">🐾</span>
    <small>Back To Top</small>
  `;
  window.addEventListener("scroll",()=>{
    topBtn.classList.toggle("visible",window.scrollY>100);
  });
  navRow.append(logo, nav, topBtn);
  headerContainer.appendChild(navRow);
=======
export async function Header() {
    
    const headerContainer = document.getElementById("header");
        
    if (!headerContainer) {
        console.error("No header found");
        return;
    }

    headerContainer.classList.add("site-header");
    const topBarContainer=document.getElementById("top-bar");

    const topBar = document.createElement("div");
    topBar.classList.add("top-bar");

  try {
    const response = await fetch("./data/clinic-info.json");

    if (!response.ok) {
      throw new Error(`Couldn't load info: ${response.status}`);
    }

    const records = await response.json();
    const info = Array.isArray(records) ? records[0] : records;

    topBar.innerHTML = `
      <div class="top-bar__inner">
        <span>${info.schedule}</span>
        <div class="top-bar__links">
          <a href="mailto:${info.email}">✉ ${info.email}</a>
          <a href="${info.Facebook}" class="social-mark" aria-label="Facebook">f</a>
          <a href="${info.Instagram}" class="social-mark" aria-label="Instagram">◎</a>
        </div>
      </div>
    `;
  } catch (error) {
    console.error("Could not display footer information.", error);
  }
  topBarContainer.appendChild(topBar);
  const navRow = document.createElement("div");
  navRow.classList.add("nav-row");

  const logo = document.createElement("a");
  logo.classList.add("logo");
  logo.href = "./index.html";
  logo.textContent = "LOGO PH";
  logo.setAttribute("aria-label", "Veterinary clinic home");

  const nav = document.createElement("nav");
  nav.classList.add("nav-links");
  nav.setAttribute("aria-label", "Main navigation");

  try {
    const response = await fetch("./data/pages.json");

    if (!response.ok) {
      throw new Error(`Couldn't load pages.json: ${response.status}`);
    }

    const pages = await response.json();

    if (!Array.isArray(pages)) {
      throw new Error("pages.json must contain an array");
    }

    pages.forEach((page) => {
      const link = document.createElement("a");
      link.textContent = page.title;
      link.href = page.url;
      link.classList.add("nav-btn");
      nav.appendChild(link);
    });
  } catch (error) {
    console.error("Navigation links couldn't load.", error);
  }

  const topBtn = document.createElement("a");
  topBtn.classList.add("back-to-top");
  topBtn.href = "#top";
  topBtn.innerHTML = `
    <span class="back-to-top__icon" aria-hidden="true">🐾</span>
    <small>Back To Top</small>
  `;
  window.addEventListener("scroll",()=>{
    topBtn.classList.toggle("visible",window.scrollY>100);
  });
  navRow.append(logo, nav, topBtn);
  headerContainer.appendChild(navRow);
>>>>>>> 5c5ee8e6da83f21de9a0be77c50b8a0d760bde23
}