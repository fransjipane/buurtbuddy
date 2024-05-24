const hamburger = document.querySelector('.hamburger')

document.querySelector('#menu').addEventListener('click', function() {
    const header = document.querySelector('header');
    header.classList.toggle('menu-open');
    if (hamburger.getAttribute('aria-expanded') === 'true') {
        hamburger.setAttribute('aria-expanded', 'false');
    } else {
        hamburger.setAttribute('aria-expanded', 'true');
    }
});