dotenv.config();
 
import dns from 'node:dns'; // or const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']); 
/*
- This solves the querySrv ECONNREFUSED error.
  a DNS resolution failure, ie your local dev envt or local ISP's DNS cannot lookup the hidden SRV records
  bundled inside the standard MongoDB Atlas mongodb+srv:// connection URI. 
 */

// package imports
import express from 'express';
import cors from "cors";
import dotenv from 'dotenv';

// Routes and all local import after
import notesRoutes from './routes/notesRoutes.js';  // add  the extentions: .js 
import { connectDB } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors()); // cors must be before the rateLimiter

app.use(express.json());
app.use(rateLimiter); 
//rateLimiter must be above app.use('/api/notes', notesRoutes). otherwise it never executes.
app.use('/api/notes', notesRoutes);

connectDB().then( () => {
  app.listen(PORT, () => {    // connect to db 1st and then listen.
    console.log('Server started on port :', PORT);
  });
});



