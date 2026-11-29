
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const filterButtons = document.querySelectorAll("[data-filter]");
const extensionCards = document.querySelectorAll("[data-extension-card]");




const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.remove("dark");
} else {
  document.body.classList.add("dark");
}


function updateThemeIcon(): void {
  if (!(themeIcon instanceof HTMLImageElement)) return;

  const isDark = document.body.classList.contains("dark");

  if (isDark) {
    themeIcon.src = "assets/images/icon-sun.svg";
    themeIcon.alt = "Switch to light mode";
  } else {
    themeIcon.src = "assets/images/icon-moon.svg";
    themeIcon.alt = "Switch to dark mode";
  }
}


updateThemeIcon();


themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  
  localStorage.setItem("theme", isDark ? "dark" : "light");

  
  updateThemeIcon();
});



function isExtensionActive(card: Element): boolean {
  const checkbox = card.querySelector('input[type="checkbox"]');

  if (checkbox instanceof HTMLInputElement) {
    return checkbox.checked;
  }

  return false;
}



let currentFilter = "all";

function filterExtensions(filter: string): void {
  extensionCards.forEach((card) => {
    const isActive = isExtensionActive(card);

    if (filter === "all") {
      (card as HTMLElement).style.display = "";
    } else if (filter === "active") {
      (card as HTMLElement).style.display = isActive ? "" : "none";
    } else if (filter === "inactive") {
      (card as HTMLElement).style.display = isActive ? "none" : "";
    }
  });
}



filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = (button as HTMLElement).dataset.filter;

    if (!selectedFilter) return;

    
    currentFilter = selectedFilter;

    
    filterExtensions(currentFilter);

    
    filterButtons.forEach((btn) => {
      (btn as HTMLElement).classList.remove("bg-[#F05B57]", "text-white");

      (btn as HTMLElement).classList.add(
        "bg-gray-100",
        "dark:bg-[hsl(226_25%_17%)]",
        "text-[#091540]",
        "dark:text-white",
      );

      (btn as HTMLElement).setAttribute("aria-pressed", "false");
    });


    (button as HTMLElement).classList.add("bg-[#F05B57]", "text-white");

    (button as HTMLElement).classList.remove(
      "bg-gray-100",
      "dark:bg-[hsl(226_25%_17%)]",
      "text-[#091540]",
      "dark:text-white",
    );

    (button as HTMLElement).setAttribute("aria-pressed", "true");
  });
});



extensionCards.forEach((card) => {
  const removeButton = card.querySelector("[data-remove]");

  removeButton?.addEventListener("click", () => {
    card.remove();
  });
});



extensionCards.forEach((card) => {
  const checkbox = card.querySelector('input[type="checkbox"]');

  checkbox?.addEventListener("change", () => {
    // Refresh the current filter
    filterExtensions(currentFilter);
  });
});
