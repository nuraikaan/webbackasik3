require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoutes = require('./routes/products');
const PORT = process.env.PORT || 4000;

const app = express();

// 🔹 MIDDLEWARE FIRST
app.use(cors());
app.use(express.json());

// 🔹 API ROUTES SECOND
app.use('/products', productRoutes);

// 🔹 STATIC FILES LAST
app.use(express.static('public'));

// 🔹 DATABASE
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(4000, () =>
      console.log('🚀 Server running on port 4000')
    );
  })
  .catch(err => console.error(err));

