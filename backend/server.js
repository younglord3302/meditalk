const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const recordRoutes = require('./routes/records');
app.use('/api/records', recordRoutes);

const familyRoutes = require('./routes/family');
app.use('/api/family', familyRoutes);

const documentRoutes = require('./routes/documents');
app.use('/api/documents', documentRoutes);

app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => res.send('API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
