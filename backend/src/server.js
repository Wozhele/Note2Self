dotenv.config();
 
import dns from 'node:dns'; 
dns.setServers(['1.1.1.1', '8.8.8.8']); 
//This solves the querySrv ECONNREFUSED error.

// package imports
import express from 'express';
import cors from "cors";
import dotenv from 'dotenv';
import path from 'path';

// Routes and all local import after
import notesRoutes from './routes/notesRoutes.js';  // add  the extentions: .js 
import { connectDB } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

if (process.env.NODE_ENV !== 'production') {
  app.use(cors()); // cors must be before the rateLimiter
}

app.use(express.json());
app.use(rateLimiter); 
//rateLimiter must be above app.use('/api/notes', notesRoutes). otherwise it never executes.
app.use('/api/notes', notesRoutes);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.get(/(.*)/, (req, res) => {
    res.sendFile(path.join(__dirname, '..frontend', 'dist', 'index.html'));
  })
}

connectDB().then( () => {
  app.listen(PORT, () => {    // connect to db 1st and then listen.
    console.log('Server started on port :', PORT);
  });
});



