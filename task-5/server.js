const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.json());

let nextId = 3;
let items = [
  { id: 1, title: 'Design RESTful API Endpoints', status: 'Completed' },
  { id: 2, title: 'Integrate Frontend with Fetch', status: 'Pending' }
];

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/api/items', (req, res) => {
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newItem = { id: nextId++, title: title.trim(), status: 'Pending' };
  items.unshift(newItem);
  res.status(201).json(newItem);
});

app.put('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'Item not found' });

  if (req.body.title) item.title = req.body.title.trim();
  if (req.body.status) item.status = req.body.status;
  res.json(item);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ error: 'Item not found' });

  items.splice(index, 1);
  res.json({ message: 'Deleted successfully' });
});

app.listen(3000, () => {
  console.log('Task 5 Server running on http://localhost:3000');
});