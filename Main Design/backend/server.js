// 1. Import Express
const express = require('express');
const path = require('path');

// 2. Initialize the Express app
const app = express();
const PORT = process.env.PORT || 3000; 

// 3. Serve Static Files
app.use(express.static(path.join(__dirname, '..', 'public')));

// 4. Define a basic route for the homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// 5. Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});