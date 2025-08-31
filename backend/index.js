const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

// Import models and routes
const Review = require("./models/review.model.js");
const reviewRoute = require("./routes/review.route.js");
const Movie = require("./models/movie.model.js");
const movieRoute = require("./routes/movie.route.js");
const userRoute = require("./routes/user.route.js"); // NEW

const app = express();
const apiURL = process.env.API_URL;

const OpenAI = require('openai');


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY 
});


app.post('/primeora/chat', async (req, res) => {
  try {
    const { message, chatHistory = [] } = req.body;

    
    const systemPrompt = `You are a movie expert assistant for PrimeOra streaming service. 
    Provide helpful, concise information about movies, recommendations, and streaming.
    Keep responses under 3 sentences. Be friendly and enthusiastic about movies!`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...chatHistory.slice(-4), 
      { role: 'user', content: message }
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: messages,
      max_tokens: 150,
      temperature: 0.7
    });

    res.json({ 
      response: completion.choices[0].message.content,
      messageCount: chatHistory.length + 2 
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to get response' });
  }
});

// CORS configuration
app.use(
  cors({
    origin: "http://localhost:5173", 
    methods: "GET, POST, PUT, DELETE",
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// MongoDB connection
mongoose
  .connect(
    apiURL
  )
  .then(() => {
    console.log("✅ Connected to database");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("❌ Connection Failed");
  });

app.get("/", (req, res) => {
  res.send("Hello from Node API Server");
});

app.use("/primeora/reviews", reviewRoute);
app.use("/primeora/movies", movieRoute);
app.use("/api/users", userRoute);
