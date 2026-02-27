const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const homeFoodsRouter = require('./routes/homeFoods');
const restaurantFoodsRouter = require('./routes/restaurantFoods');
const eventFoodsRouter = require('./routes/eventFoods');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ message: 'FoodShare Connect API is running' });
});

app.use('/api/home-foods', homeFoodsRouter);
app.use('/api/restaurant-foods', restaurantFoodsRouter);
app.use('/api/event-foods', eventFoodsRouter);

async function startServer() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodshare_connect';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect server:', error.message);
    process.exit(1);
  }
}

startServer();
