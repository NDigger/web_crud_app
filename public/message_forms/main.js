const textarea = document.getElementById('textarea');

const randomQuestions = [
    'How is your mood today?',
    'Are you having fun?',
    'Today I touched the grass but...',
    'A sad story has happened...',
    'How did you get here?'
]

textarea.setAttribute('placeholder', randomQuestions[
    Math.floor(Math.random() * randomQuestions.length)
])
