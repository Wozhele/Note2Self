//
import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MOGODB CONNECTED SUCCESSFULLY');
  } catch (error) {
    console.error('Error connecting to server: ', error);
    process.exit(1);
    //exit(1) with failure. exit(0) for success
  }
};
