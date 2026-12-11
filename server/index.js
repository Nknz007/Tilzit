
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
 const PORT = process.env.PORT || 3001;

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

 app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://tilzit.onrender.com'
  ]
}));

app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Сервер Тильзит работает' });
});

app.post('/api/order', async (req, res) => {
  try {
    if (!BOT_TOKEN || !CHAT_ID) {
      return res.status(500).json({
        error: 'Не настроены данные Telegram'
      });
    }

    const {
      name,
      phone,
      fulfillment,
      address,
      comment,
      items,
      total
    } = req.body;

    if (
      !name ||
      !phone ||
      !fulfillment ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        error: 'Заполните обязательные поля и добавьте товары'
      });
    }

    const itemsText = items.map(item => {
      const quantity = Number(item.quantity);
      const price = String(item.price || '');

      return `• ${item.name} — ${quantity} шт. (${price})`;
    }).join('\n');

    const message = [
      '🍽 НОВЫЙ ЗАКАЗ — ТИЛЬЗИТ',
      '',
      `👤 Имя: ${name}`,
      `📞 Телефон: ${phone}`,
      `🚚 Получение: ${fulfillment}`,
      address ? `📍 Адрес: ${address}` : '',
      '',
      '🛒 СОСТАВ ЗАКАЗА:',
      itemsText,
      '',
      `💰 ИТОГО: ${total} ₽`,
      comment ? `💬 Комментарий: ${comment}` : '',
    ].filter(Boolean).join('\n');

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message
        })
      }
    );

    const result = await telegramResponse.json();

    if (!result.ok) {
      console.error('Ошибка Telegram:', result);
      return res.status(502).json({
        error: 'Telegram не смог отправить сообщение'
      });
    }

    res.json({
      success: true,
      message: 'Заказ отправлен в Telegram'
    });

  } catch (error) {
    console.error('Ошибка сервера:', error);

    res.status(500).json({
      error: 'Внутренняя ошибка сервера'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер Тильзит запущен: http://localhost:${PORT}`);
});
