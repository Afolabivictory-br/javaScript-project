const icon = document.querySelector('.icon');
const navlinks = document.querySelector('.navlinks');

icon.addEventListener("click", () => {
    navlinks.classList.toggle("active")
})