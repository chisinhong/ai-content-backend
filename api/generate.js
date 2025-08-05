const express = require('express');
const OpenAI = require('openai');

const app = express();
app.use(express.json());

// 用Grok API
const openai = new OpenAI({
  apiKey: process.env.GROK_API_KEY,
  baseURL: 'https://api.x.ai/v1',
});

// 允許CORS（前端Vercel call後端）
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept'
  );
  next();
});

app.post('/api/generate', async (req, res) => {
  const { keyword, platform } = req.body;
  if (!keyword || !platform) {
    return res.status(400).json({ content: 'Missing keyword or platform' });
  }
  try {
    const prompt = `Generate an engaging social media post for ${platform} about ${keyword} in Chinese (Hong Kong style). Include hashtags and emojis. Keep it short and catchy.`;
    const response = await openai.chat.completions.create({
      model: 'grok-beta', // 假設Grok用此model，確認見https://x.ai/api
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 100,
    });
    res.json({ content: response.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ content: 'Error generating content' });
  }
});

module.exports = app;
