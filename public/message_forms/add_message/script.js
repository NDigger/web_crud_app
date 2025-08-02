const form = document.getElementById('form');

form.addEventListener('submit', e => {
    if (textarea.value == "") {
        e.preventDefault();
        alert("Please, don't be that silent.")
    }
})