import { fetchMessages, reloadMessages } from '/loader.js';

const idSortButton = document.getElementById('sort-id');
const textSortButton = document.getElementById('sort-text');
const charSortButton = document.getElementById('sort-char');

const buttonSortStates = ['No sort by', 'Sort by', 'Reverse sort by'];
idSortButton.textContent = `${buttonSortStates[sessionStorage.getItem('sort-id') ?? 0]} ${idSortButton.id}`;
textSortButton.textContent = `${buttonSortStates[sessionStorage.getItem('sort-text') ?? 0]} ${textSortButton.id}`;
charSortButton.textContent = `${buttonSortStates[sessionStorage.getItem('sort-char') ?? 0]} ${charSortButton.id}`;

const changeButtonSortState = e => {
    const button = e.target;
    const current = Number(sessionStorage.getItem(button.id) ?? 0);
    const newSortState = (current + 1) % buttonSortStates.length;
    sessionStorage.setItem(button.id, String(newSortState));
    button.textContent = `${buttonSortStates[newSortState]} ${button.id}`;
    fetchMessages((data) => {
        reloadMessages(data.messages)
    })
}

idSortButton.addEventListener('click', changeButtonSortState);
textSortButton.addEventListener('click', changeButtonSortState);
charSortButton.addEventListener('click', changeButtonSortState);