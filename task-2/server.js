const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const submissions = [];

app.get('/', (req, res) => {
  res.render('index', { error: null, submissions, formData: {} });
});

app.post('/submit', (req, res) => {
  const { name, email, age, course } = req.body;

  if (!name || name.trim().length < 3) {
    return res.render('index', {
      error: 'Server Error: Name must be at least 3 characters.',
      submissions,
      formData: req.body
    });
  }
  if (!email || !email.includes('@')) {
    return res.render('index', {
      error: 'Server Error: Please enter a valid email address.',
      submissions,
      formData: req.body
    });
  }
  const ageNum = Number(age);
  if (!ageNum || ageNum < 16 || ageNum > 100) {
    return res.render('index', {
      error: 'Server Error: Age must be between 16 and 100.',
      submissions,
      formData: req.body
    });
  }
  if (!course) {
    return res.render('index', {
      error: 'Server Error: Please select an internship track.',
      submissions,
      formData: req.body
    });
  }

  submissions.unshift({
    name: name.trim(),
    email: email.trim(),
    age: ageNum,
    course
  });

  res.render('index', { error: null, submissions, formData: {} });
});

app.listen(3000, () => {
  console.log('Task 2 Server running on http://localhost:3000');
});