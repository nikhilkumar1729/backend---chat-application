const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// In-memory "database" for demo purposes
const codes = {
  'ABC123': { redeemed: false, user: null },
  'XYZ789': { redeemed: false, user: null }
};

app.post('/redeem', (req, res) => {
  const { code, user } = req.body;

  if (!codes[code]) {
    return res.status(400).json({ success: false, message: 'Invalid code.' });
  }
  if (codes[code].redeemed) {
    return res.status(409).json({ success: false, message: 'Code already redeemed.' });
  }

  codes[code].redeemed = true;
  codes[code].user = user;
  return res.json({ success: true, message: 'Code redeemed successfully!' });
});

app.get('/codes', (req, res) => {
  res.json(codes);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Redemption backend listening on port ${PORT}`));
