const express = require('express');
const app = express();
const path = require('path');
require('dotenv').config(); // Чтение файла .env

const db = require('../db');
const query = require('./query');
const dbAccess = require('./dbaccess');

// app.get('/', async (req, res) => {
//   try {
//     const result = await db.query('SELECT * FROM messages');
//     // res.json(result.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Internal Server Error');
//   }
// });

app.use(express.json()) // Доступ к телу запроса req.body с помощью .json
app.use(express.urlencoded({ extended: true })) // Доступ к телу запроса req.query с помощью ссылки видимо
app.use(express.static(path.join(__dirname, '..', 'public'))); // Если просят данные то доставать из public

let currentPage = 0
const messagesPerPage = 15

app.get('/', async (req, res) => {
  currentPage = req.query.page ?? 0
  currentPage = Number(currentPage)
  const rowsCount = await dbAccess.getRowsCount();
  const pagesCount = Math.ceil(rowsCount/messagesPerPage - 1);
  // I personally don't like this approach but it was the task I had to complete
  // I'd prefer to send user to the page 404
  if (currentPage <= pagesCount && currentPage >= 0) {
    res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
  } else {
    res.redirect('/')
  }
});

// 200 — всё прошло успешно.
// 400 — ошибка со стороны клиента (неверный запрос, нет нужных данных и т.п.).
// 401 — не авторизован.
// 403 — запрещено (доступ есть, но нельзя).
// 404 — не найдено.
// 500 — ошибка на сервере.

app.post('/api/message', async (req, res) => {
  try {
    await dbAccess.insertMessage(req.body.text, req.body.char);
    res.status(200);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
})

app.get('/api/message', async (req, res) => {
  try {
    const messages = await dbAccess.getMessages(
      query.getFilterPart(req), 
      query.getOrderPart(req), 
      query.getOffsetPart(currentPage, messagesPerPage)
    );
    // const filteredRowsCount = await dbAccess.getFilteredRowsCount(query.getFilterPart(req))
    // const pagesCount = Math.ceil(Number(filteredRowsCount)/messagesPerPage - 1);

    // const redirect = currentPage > pagesCount ? '/' : ''
    // console.log(redirect, currentPage, pagesCount)
    const rowsCount = await dbAccess.getRowsCount();

    res.json({
      messages: messages, 
      rowsCount: rowsCount, 
      messagesPerPage: messagesPerPage, 
      // redirect: redirect
    });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Database error" });
  }
})

app.delete('/api/message', async (req, res) => {
  try {
    await db.query('DELETE FROM messages WHERE id=$1', [req.body.id]);
    res.sendStatus(200);
  } catch(err) {
    console.error(err)
    res.sendStatus(500);
  }
})

app.put('/api/message', async (req, res) => {
  try {
    await db.query('UPDATE messages SET text=$1, char=$2 WHERE id=$3', [req.body.text, req.body.char, req.body.id]);
    res.sendStatus(200)
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
})

const listener = app.listen(process.env.PORT || 3000, () => { 
  console.log('Your app is listening on port ' + listener.address().port);
})

