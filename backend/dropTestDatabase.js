const mongoose = require('mongoose');

async function dropTestDB() {
  try {
    await mongoose.connect(
      'mongodb+srv://adigupt:z2SxtLnL4vzTgXGq@primeora.zciufzg.mongodb.net/test?retryWrites=true&w=majority',
      { useNewUrlParser: true, useUnifiedTopology: true }
    );

    console.log('✅ Connected to `test` database');
    await mongoose.connection.dropDatabase();
    console.log('🔥 `test` database dropped successfully');

    await mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error dropping `test` database:', err);
  }
}

dropTestDB();
