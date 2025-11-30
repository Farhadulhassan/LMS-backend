import mongoose from 'mongoose';

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDb = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      // Recommended options can be added here
      // useNewUrlParser and useUnifiedTopology are defaults in newer mongoose
    };

    cached.promise = mongoose.connect(process.env.MONGODB_URL, opts).then((mongooseInstance) => {
      cached.conn = mongooseInstance;
      console.log('DB Connected');
      return cached.conn;
    }).catch((err) => {
      cached.promise = null;
      console.error('DB Connection Error:', err.message);
      throw err;
    });
  }

  return cached.promise;
};

export default connectDb;