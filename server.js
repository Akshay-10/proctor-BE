const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS to allow external apps to load the widget
app.use(cors());

// Serve static files from the frontend directory (where widget.js lives)
app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.send('Proctoring Backend Running');
});

// API endpoint placeholder
app.post('/api/start-session', (req, res) => {
    // Logic to start proctoring session
    res.json({ success: true, sessionId: '12345' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
