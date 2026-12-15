const express = require('express');
const app = express();
require('dotenv').config();
const PORT = process.env.PORT || 1300;


const dbConnect = require('./config/dbConfig')
dbConnect();

const cors = require('cors');
app.use(cors());
app.use(express.json());


const userRoute = require('./routes/userRoute');


const data = require('./data.json');

app.get('/', (req, res) => {
  res.send("Hello user, this is home page");
});

app.use('/user', userRoute);

app.get('/products', (req, res) => {
  res.send(data);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});