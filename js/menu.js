const item = document.querySelector("nav li.group");

if (item) {
    const link = item.querySelector("a");
    const submenu = item.querySelector("ul");
    let sluiten = false;

    item.addEventListener("focusin", () => {
        if (!sluiten) {
            submenu.classList.remove("hidden");
        }
    });

    item.addEventListener("focusout", event => {
        if (!item.contains(event.relatedTarget)) {
            submenu.classList.add("hidden");
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && item.contains(document.activeElement)) {
            sluiten = true;
            link.focus();
            submenu.classList.add("hidden");
            sluiten = false;
        }
    });
}
