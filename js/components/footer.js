<<<<<<< HEAD
export async function Footer() {
  const footerContainer = document.getElementById("footer");

  if (!footerContainer) {
    console.error("No footer element found.");
    return;
  }

  footerContainer.classList.add("site-footer");

  try {
    const response = await fetch("./data/clinic-info.json");

    if (!response.ok) {
      throw new Error(`Couldn't load footer info: ${response.status}`);
    }
    const records=await response.json();
    const info=Array.isArray(records)?records[0]: records;
    if(!info){
      throw new Error("Clinic info is empty");
    }


    const blocksRow = document.createElement("div");
    blocksRow.classList.add("footer-blocks","dgrid");

    // Build one footer section for each configured block.
    info.blocks.forEach((block) => {
      const section = document.createElement("section");
      section.classList.add("footer-block","p-20");
      section.style.backgroundColor = block.backgroundColor;
      const heading = document.createElement("h2");
      heading.textContent = block.title;
      section.appendChild(heading);

    if (block.text) {
        const paragraph = document.createElement("p");
        paragraph.textContent = block.text;
        section.appendChild(paragraph);
      }

      if (Array.isArray(block.items)) {
        const list = document.createElement("ul");

        block.items.forEach((item) => {
          const listItem = document.createElement("li");
          listItem.textContent = item;
          list.appendChild(listItem);
        });

        section.appendChild(list);
      }

      if (block.linkText && block.linkUrl) {
        const link = document.createElement("a");
        link.textContent = block.linkText;
        link.href = block.linkUrl;
        section.appendChild(link);
      }


      blocksRow.appendChild(section);
    });

    // Add the contact details below the blocks.
    const contactRow = document.createElement("div");
    contactRow.classList.add("footer-contact","flex-sb");

    const address = document.createElement("span");
    address.textContent = info.address;

    const phone = document.createElement("a");
    phone.textContent = info.phone;
    phone.href = `tel:${info.phone.replaceAll(" ", "")}`;

    contactRow.append(address, phone);

    const copyright = document.createElement("div");
    copyright.classList.add("footer-copyright");
    copyright.textContent = info.copyright;

    footerContainer.replaceChildren(blocksRow, contactRow, copyright);
  } catch (error) {
    console.error("Could not display footer information.", error);
  }
=======
export async function Footer() {
  const footerContainer = document.getElementById("footer");

  if (!footerContainer) {
    console.error("No footer element found.");
    return;
  }

  footerContainer.classList.add("site-footer");

  try {
    const response = await fetch("./data/clinic-info.json");

    if (!response.ok) {
      throw new Error(`Couldn't load footer info: ${response.status}`);
    }
    const records=await response.json();
    const info=Array.isArray(records)?records[0]: records;
    if(!info){
      throw new Error("Clinic info is empty");
    }


    const blocksRow = document.createElement("div");
    blocksRow.classList.add("footer-blocks","dgrid");

    // Build one footer section for each configured block.
    info.blocks.forEach((block) => {
      const section = document.createElement("section");
      section.classList.add("footer-block","p-20");
      section.style.backgroundColor = block.backgroundColor;
      const heading = document.createElement("h2");
      heading.textContent = block.title;
      section.appendChild(heading);

    if (block.text) {
        const paragraph = document.createElement("p");
        paragraph.textContent = block.text;
        section.appendChild(paragraph);
      }

      if (Array.isArray(block.items)) {
        const list = document.createElement("ul");

        block.items.forEach((item) => {
          const listItem = document.createElement("li");
          listItem.textContent = item;
          list.appendChild(listItem);
        });

        section.appendChild(list);
      }

      if (block.linkText && block.linkUrl) {
        const link = document.createElement("a");
        link.textContent = block.linkText;
        link.href = block.linkUrl;
        section.appendChild(link);
      }


      blocksRow.appendChild(section);
    });

    // Add the contact details below the blocks.
    const contactRow = document.createElement("div");
    contactRow.classList.add("footer-contact","flex-sb");

    const address = document.createElement("span");
    address.textContent = info.address;

    const phone = document.createElement("a");
    phone.textContent = info.phone;
    phone.href = `tel:${info.phone.replaceAll(" ", "")}`;

    contactRow.append(address, phone);

    const copyright = document.createElement("div");
    copyright.classList.add("footer-copyright");
    copyright.textContent = info.copyright;

    footerContainer.replaceChildren(blocksRow, contactRow, copyright);
  } catch (error) {
    console.error("Could not display footer information.", error);
  }
>>>>>>> 5c5ee8e6da83f21de9a0be77c50b8a0d760bde23
}