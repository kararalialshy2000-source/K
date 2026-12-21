const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error('BOT_TOKEN is missing');
}

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id,
    '👑 KING TRADING | AI GOLD\n\nWelcome!\n\nChoose a command:\n/analyze - Gold Analysis\n/help - Help'
  );
});

bot.onText(/\/analyze/, (msg) => {
  bot.sendMessage(msg.chat.id,
    '🥇 KING TRADING GOLD\n\nXAUUSD Analysis\n\nMarket data is not connected yet.\nWaiting for TradingView connection.'
  );
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id,
    'KING TRADING GOLD\n\n/start - Start Bot\n/analyze - Gold Analysis\n/help - Help'
  );
});

bot.on('polling_error', (error) => {
  console.log(error.message);
});

console.log('KING TRADING GOLD is running!');
