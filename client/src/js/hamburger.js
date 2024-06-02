const hamburger = document.querySelector('.hamburger')
const sidebar = document.querySelector('#side-bar')

document.querySelector('#menu').addEventListener('click', function() {
    const header = document.querySelector('header');

        if(sidebar) {
            sidebar.classList.toggle('menu-open');
        }
        header.classList.toggle('menu-open');
    if (hamburger.getAttribute('aria-expanded') === 'true') {
        hamburger.setAttribute('aria-expanded', 'false');
    } else {
        hamburger.setAttribute('aria-expanded', 'true');
    }
});