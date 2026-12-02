
const footer = document.querySelector('footer');

if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace("2026", year);
}
