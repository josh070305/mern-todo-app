const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose'); // Import Mongoose
require('dotenv').config(); // Import dotenv to read .env file

const app = express();

// --- 1. Mongoose Connection and Setup ---
const DB = process.env.MONGO_URI; // Reads the URI from your .env file

// Connect to MongoDB
mongoose.connect(DB).then(() => {
    console.log('✅ MongoDB connected successfully!');
    
    // Start listening only after the database is connected
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Listening at http://localhost:${process.env.PORT || 5000}`);
    });

}).catch((error) => {
    // If the connection fails (e.g., mongod not running, wrong URI)
    console.error('❌ MongoDB connection error. Check your .env file and ensure mongod is running:', error.message);
});

// --- 2. Mongoose Schema and Model ---
// This defines the structure of your data in the database
const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String
});

// The 'Todo' Model is what you use to interact with the 'todos' collection
const Todo = mongoose.model('Todo', todoSchema);

// --- Middleware ---
app.use(bodyParser.json());
// Allowing all origins for local development is safe for now
app.use(cors());


// --- 3. Rewritten API Routes using MongoDB/Mongoose ---

// GET all todos
app.get('/todos', async (req, res) => {
    try {
        // Find all documents in the 'todos' collection
        const todos = await Todo.find({}); 
        res.status(200).json(todos);
    } catch (e) {
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
});

// POST a new todo
app.post('/todos', async (req, res) => {
    try {
        // Create a new Todo document based on the request body
        const newTodo = new Todo({
            title: req.body.title,
            description: req.body.description
        });
        const savedTodo = await newTodo.save(); // Save to the database
        res.status(201).json(savedTodo);
    } catch (e) {
        res.status(400).json({ error: 'Failed to create todo' });
    }
});

// DELETE a todo
app.delete('/todos/:id', async (req, res) => {
    try {
        // Find by the MongoDB ID and delete it
        const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

        if (!deletedTodo) {
            return res.status(404).send('Todo item not found.');
        }
        
        // After deleting, fetch and send the remaining list back to the frontend
        const todos = await Todo.find({});
        res.status(200).json(todos);

    } catch (e) {
        res.status(400).json({ error: 'Invalid ID format or delete error.' });
    }
});

// PUT (Update) a todo
app.put('/todos/:id', async (req, res) => {
    try {
        // Find by ID and update the fields, returning the new version
        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.id,
            { title: req.body.title, description: req.body.description },
            { new: true } 
        );

        if (!updatedTodo) {
            return res.status(404).send('Todo item not found.');
        }
        
        // After updating, fetch and send the full list back
        const todos = await Todo.find({});
        res.status(200).json(todos); 
        
    } catch (e) {
        res.status(400).json({ error: 'Invalid ID format or update error.' });
    }
});

// The legacy routes for single item GET and in-memory PUT/DELETE are removed
// The root route remains for serving the index.html (if applicable)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})


// Final fall-through route
app.use('*', (req, res) => {
    res.status(404).send('Route not defined');
});

// Note: app.listen() is now inside the mongoose.connect().then() block
module.exports = app;