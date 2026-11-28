import 'dotenv/config';
import express from 'express';

const app = express();

app.get('/services', async (req, res) => {
  try {
    const response = await fetch('https://api.render.com/v1/services?includePreviews=true&limit=20', {
      headers: {
        accept: 'application/json',
        authorization: `Bearer ${process.env.RENDER_API_KEY}`
      }
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Server is running'));