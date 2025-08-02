export const getOrderPart = req => {
  const idSort = Number(req.query.sortId);
  const textSort = Number(req.query.sortText);
  const charSort = Number(req.query.sortChar);
  let idQuery = '';
  switch (idSort) {
    case 1:
      idQuery = 'id ASC';
      break;
    case 2:
      idQuery = 'id DESC';
      break;
  }
  let textQuery = '';
  switch (textSort) {
    case 1:
      textQuery = 'text ASC';
      break;
    case 2:
      textQuery = 'text DESC';
      break;
  }
  let charQuery = '';
  switch (charSort) {
    case 1:
      charQuery = 'char ASC'
      break;
    case 2:
      charQuery = 'char DESC'
      break;
  }
  return [idQuery, textQuery, charQuery].filter(v => v).join(', ');
}

export const getFilterPart = req => {
  const idFilter = Number(req.query.filterId);
  const textFilter = req.query.filterText;
  const charFilter  = req.query.filterChar;
  console.log(req.query)
  const idQuery = (idFilter != '' && idFilter != null) ? `id=${String(idFilter)}` : ''
  const textQuery = (textFilter != '' && textFilter != null) ? `LOWER(text) LIKE '%${String(textFilter).toLowerCase()}%'` : ''
  const charQuery = (charFilter != '' && charFilter != null) ? `LOWER(char)='${String(charFilter).toLowerCase()}'` : ''
  return [idQuery, textQuery, charQuery].filter(v => v).join(' AND ')
}

// cp = 1; ms = 6-10
// cp = 2; ms = 11-15
export const getOffsetPart = (currentPage, messagesPerPage) => {
  return ` LIMIT ${messagesPerPage} OFFSET ${currentPage * messagesPerPage}`
}

export default { getOrderPart, getFilterPart, getOffsetPart }