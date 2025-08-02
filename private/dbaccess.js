import db from '../db.js'

export const getMessages = async (filterQuery = '', orderQuery = '', offsetQuery = '') => {
  const result = await db.query(
    `SELECT * FROM messages${filterQuery ? ` WHERE ${filterQuery}` : ''} ${orderQuery ? ` ORDER BY ${orderQuery}` : ''} ${offsetQuery}`
    )
  return result.rows
}

export const getFilteredRowsCount = async (filterQuery = '') => {
    const result = await db.query(`SELECT COUNT(*) FROM messages${filterQuery ? ` WHERE ${filterQuery}` : ''}`);
    return result.rows[0].count
}

export const getRowsCount = async () => {
    const result = await db.query(`SELECT COUNT(*) FROM messages`);
    return result.rows[0].count
}

export const insertMessage = async (text, char) => {
    const result = await db.query('INSERT INTO messages(text, char) VALUES($1, $2)', [text, char]);
    return result
}

export default {getMessages, getRowsCount, insertMessage, getFilteredRowsCount};
