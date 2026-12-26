
const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('DEMOCRAX Backend Server is Running!');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`DEMOCRAX Server running on port ${PORT}`);
});
