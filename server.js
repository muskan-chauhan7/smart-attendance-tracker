const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));


// Core Logic Functions
const calculateAttendance = (attended, total) => {
    if (total === 0) return { percentage: 0, status: 'Low Attendance', bunk: 0, required: 0 };

    const percentage = (attended / total) * 100;
    let status = '';
    let bunk = 0;
    let required = 0;

    if (percentage < 75) {
        status = 'Low Attendance';
        // (attended + x) / (total + x) >= 0.75
        // attended + x >= 0.75 * total + 0.75 * x
        // 0.25 * x >= 0.75 * total - attended
        // x >= (0.75 * total - attended) / 0.25
        required = Math.ceil((0.75 * total - attended) / 0.25);
    } else if (percentage <= 85) {
        status = 'Average';
        // attended / (total + x) >= 0.75
        // attended >= 0.75 * total + 0.75 * x
        // 0.75 * x <= attended - 0.75 * total
        // x <= (attended - 0.75 * total) / 0.75
        bunk = Math.floor((attended - 0.75 * total) / 0.75);
    } else {
        status = 'Safe';
        bunk = Math.floor((attended - 0.75 * total) / 0.75);
    }

    return {
        percentage: percentage.toFixed(2),
        status,
        bunk: Math.max(0, bunk),
        required: Math.max(0, required)
    };
};

// API Endpoints
app.post('/api/calculate', (req, res) => {
    const { subjects } = req.body;

    if (!subjects || !Array.isArray(subjects)) {
        return res.status(400).json({ error: 'Invalid subjects data' });
    }

    const results = subjects.map(subject => {
        const { name, attended, total } = subject;
        const stats = calculateAttendance(Number(attended), Number(total));
        return { name, ...stats };
    });

    res.json(results);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
