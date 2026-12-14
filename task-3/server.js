const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', { submitted: null });
});

app.post('/submit', (req, res) => {
  const { name, email, track } = req.body;
  res.render('index', { submitted: { name, email, track } });
});

app.listen(3000, () => {
  console.log('Task 3 Server running on http://localhost:3000');
});