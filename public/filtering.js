import { reloadMessages, fetchMessages } from '/loader.js';

const filterIdInput = document.getElementById('filter-id');
const filterTextInput = document.getElementById('filter-text');
const filterCharSelect = document.getElementById('filter-char');

filterIdInput.value = sessionStorage.getItem('filter-id') ?? '';
filterTextInput.value = sessionStorage.getItem('filter-text') ?? '';
filterCharSelect.value = sessionStorage.getItem('filter-char') ?? '';

const filter = e => {
    sessionStorage.setItem(e.target.id, String(e.target.value))
    fetchMessages(data => {
        reloadMessages(data.messages)
    })
}

filterIdInput.oninput = filter
filterTextInput.oninput = filter
filterCharSelect.onchange = filter