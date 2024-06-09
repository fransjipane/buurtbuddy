document.querySelector('#loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    //eventueel nog authenticatie

    window.location.href = '../../buddys/lijstweergave/'; 
});
