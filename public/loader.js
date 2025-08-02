const messages = document.getElementById("messages");

export const clearMessages = () => {
    messages.innerHTML = ''
}

window.updateMessage = btn => {
    const messageId = btn.getAttribute('data-message-id');
    const messageText = btn.getAttribute('data-message-text');
    const messageChar = btn.getAttribute('data-message-char');
    sessionStorage.setItem("message", JSON.stringify({id: messageId, text: messageText, char: messageChar}));
    window.location.href = '/message_forms/edit_message/index.html';
}

window.removeMessage = btn => {
    const messageId = btn.getAttribute('data-message-id');
    fetch('/api/message', {
        method: "DELETE",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({id: messageId})
    })
    .then(response => {
    if (response.ok) {
      console.log('Deletion successful');
      messages.innerHTML = '';
      fetchMessages(data => {
        reloadMessages(data.messages)
      })
    } else {
      console.error('Deletion failed');
    }
  })
} 

export const fetchMessages = func => {
    const params = new URLSearchParams(window.location.search);
    const page = params.get('page') ?? '';
    const sortId = sessionStorage.getItem('sort-id') ?? '';
    const sortText = sessionStorage.getItem('sort-text') ?? '';
    const sortChar = sessionStorage.getItem('sort-char') ?? '';
    const filterId = sessionStorage.getItem('filter-id') ?? '';
    const filterText = sessionStorage.getItem('filter-text') ?? '';
    const filterChar = sessionStorage.getItem('filter-char') ?? '';
    const query = new URLSearchParams({
        sortId,
        sortText,
        sortChar,
        filterId,
        filterText,
        filterChar,
        page
    });
    fetch(`/api/message?${query}`)
    .then(res => res.json())
    .then(data => func(data)).catch(err => console.error(err));
}

export const loadMessages = (data) => {
    data.forEach(message => {
        let tag = 
        `<div class="message-container">
            <div class="message-info">
                <p class="message-id">${message.id}</p>
                <p class="message-char">${message.char != null ? message.char : '-'}</p>
                <p class="message-text">${message.text}</p>
            </div>
            <div class="message-buttons">
                <button data-message-text="${message.text}" data-message-id="${message.id}" data-message-char="${message.char ?? 'a'}" class="update-message" onclick="updateMessage(this)">Update</button>
                <button data-message-text="${message.text}" data-message-id="${message.id}" data-message-char="${message.char ?? 'a'}" class="remove-message" onclick="removeMessage(this)">Remove</button>
            </div>
        </div>`
        messages.innerHTML += tag;
    })
}

export const reloadMessages = data => {
    clearMessages();
    loadMessages(data);
}
