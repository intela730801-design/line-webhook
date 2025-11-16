const axios = require('axios');

export default async function handler(req, res) {
  if (req.method === 'POST') {
    console.log('Webhook received:', JSON.stringify(req.body));

    try {
      if (req.body.events && req.body.events.length > 0) {
        const event = req.body.events[0];
        const source = event.source;

        if (source.type === 'group') {
          console.log('Group ID:', source.groupId);

          if (event.type === 'message' && event.message.type === 'text') {
            const replyText = `收到訊息：「${event.message.text}」`;
            await replyMessage(event.replyToken, replyText);
          }
        }
      }

      res.status(200).send('OK');
    } catch (err) {
      console.error('Error:', err);
      res.status(200).send('OK');
    }
  } else {
    res.status(200).send('GET OK');
  }
}

async function replyMessage(replyToken, text) {
  const url = 'https://api.line.me/v2/bot/message/reply';
  const payload = {
    replyToken: replyToken,
    messages: [{ type: 'text', text: text }]
  };

  await axios.post(url, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.LINE_TOKEN}`
    }
  });
}
