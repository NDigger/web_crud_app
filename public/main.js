import { loadMessages, fetchMessages } from '/loader.js'

const currentPageSpan = document.getElementById('current-page');
const totalPageCountSpan = document.getElementById('total-page-count');
const previousPageButton = document.getElementById('previous-page-button');
const nextPageButton = document.getElementById('next-page-button');

const currentPage = new URLSearchParams(window.location.search).get('page') ?? '0';

fetchMessages(data => {
    loadMessages(data.messages)
    currentPageSpan.textContent = `${
        Number(currentPage) * data.messagesPerPage
    }-${
        Math.min(data.rowsCount, (Number(currentPage)+1)*data.messagesPerPage)
    }`;
    totalPageCountSpan.textContent = data.rowsCount;

    if (Number(currentPage <= 0)) {
        previousPageButton.style.opacity = 0;
        previousPageButton.disabled = true;
        previousPageButton.classList.add("no-hover");
    }
    if (Number(currentPage) >= pagesCount) {
        nextPageButton.style.opacity = 0;
        nextPageButton.disabled = true;
        nextPageButton.classList.add("no-hover");
    }
})

const shiftPage = shift => {
    const page = Number(currentPage) + shift;
    const query = new URLSearchParams({page});
    window.location.href = `/?${query}`;
}

previousPageButton.addEventListener('click', () => {shiftPage(-1)})
nextPageButton.addEventListener('click', () => {shiftPage(1)})
