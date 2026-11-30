document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        const submenu = document.querySelector("nav li.group ul");
        const portfolioLink = document.querySelector('nav li.group > a');

        if (submenu && portfolioLink) {
            submenu.classList.add("hidden");
            portfolioLink.focus();
        }
    }
});

const portfolioLink = document.querySelector('nav li.group > a');
const submenu = document.querySelector("nav li.group ul");

if (portfolioLink && submenu) {
    portfolioLink.addEventListener("focus", () => {
        submenu.classList.remove("hidden");
    });

    submenu.addEventListener("focusout", event => {
        if (!submenu.contains(event.relatedTarget)) {
            submenu.classList.add("hidden");
        }
    });

    portfolioLink.addEventListener("blur", () => {
        if (!submenu.matches(":hover") && !submenu.contains(document.activeElement)) {
            submenu.classList.add("hidden");
        }
    });
}
