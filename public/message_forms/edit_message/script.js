const updateMessage = document.getElementById('update-message');
const updateForm = document.getElementById('update-form');

const charSelect = document.getElementById('char')

const message = JSON.parse(sessionStorage.getItem("message"));
textarea.value = message.text;
charSelect.value = message.char != null ? message.char : 'a';

updateForm.addEventListener('submit', e => {
    e.preventDefault();
    updateMessage.addEventListener('click', () => {
    fetch('/api/message', {
        method: 'PUT',
        headers: {
        'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: message.id,
            text: textarea.value,
            char: charSelect.value
        })
    })
    .then(response => {
        if (response.ok) {
        window.location.href = '/';
        } else {
        console.error('Update failed');
        }
    })
    .catch(err => {
        console.error('Network error:', err);
    });
    });
})