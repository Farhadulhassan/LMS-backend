import app from '../index.js';

// Vercel serverless function entrypoint — export the Express app
// Vercel will treat this file as a Serverless Function and invoke the
// exported function with (req, res). An Express `app` is compatible.

export default app;
