/**
 * Telegram Bot Service for Andy Bakery Order Notifications
 * 
 * Configuration:
 * - Bot Token: 9044675622:AAFWXsner1_hy6ZOZX_oin6CBf8lIS-5gv8
 * - Chat ID: 6037908409
 * 
 * This service sends order notifications to the Telegram bot when users place orders.
 */

const BOT_TOKEN = '9044675622:AAFWXsner1_hy6ZOZX_oin6CBf8lIS-5gv8';
const CHAT_ID = '6037908409';

// Base API URL for Telegram Bot API
const API_BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;

/**
 * Format order data into a readable message for Telegram
 * @param {Object} order - Order details
 * @param {Array} order.items - List of purchased items
 * @param {string} order.customerName - Customer name
 * @param {string} order.phone - Customer phone
 * @param {string} order.total - Total amount
 * @returns {string} Formatted message
 */
const formatOrderMessage = (order) => {
  const timestamp = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const itemsList = order.items
    .map(
      (item) =>
        `• ${item.name} × ${item.quantity} - $${item.price.toFixed(
          2
        )}`
    )
    .join('\n');

  return `
🧁 *ANDY BAKERY ORDER NOTIFICATION*

📅 *Date:* ${timestamp}
👤 *Customer:* ${order.customerName}
📱 *Phone:* ${order.phone}

*Items Purchased:*
${itemsList}

*💰 Total:* $${order.total.toFixed(2)}

--- 
*Order ID:* #${order.id}
*Status: New Order*
`.trim();
};

/**
 * Send order notification to Telegram bot
 * @param {Object} order - Order details to send
 * @returns {Promise<Object>} Response from Telegram API
 */
export const sendOrderToTelegram = async (order) => {
  try {
    const message = formatOrderMessage(order);
    const encodedMessage = encodeURIComponent(message);
    const url = `${API_BASE}/sendMessage?chat_id=${CHAT_ID}&parse_mode=markdown&text=${encodedMessage}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.description || 'Telegram API error');
    }

    if (!data.ok) {
      throw new Error(data.description || 'Telegram response not OK');
    }

    return { success: true, data };
  } catch (error) {
    console.error('❌ Telegram notification error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send a simple text message to Telegram (for alerts, etc.)
 * @param {string} text - Message text
 * @returns {Promise<Object>} Response from Telegram API
 */
export const sendTelegramMessage = async (text) => {
  try {
    const encodedText = encodeURIComponent(text);
    const url = `${API_BASE}/sendMessage?chat_id=${CHAT_ID}&parse_mode=markdown&text=${encodedText}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!data.ok) {
      throw new Error(data.description || 'Telegram API error');
    }

    return { success: true, data };
  } catch (error) {
    console.error('❌ Telegram message error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Test connection to Telegram bot
 * @returns {Promise<Object>} Test result
 */
export const testBotConnection = async () => {
  try {
    const url = `${API_BASE}/getMe`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.ok && data.result) {
      return {
        success: true,
        botUsername: data.result.username,
        botName: data.result.first_name,
      };
    }

    throw new Error(data.description || 'Bot connection failed');
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get webhook info for the bot
 * @returns {Promise<Object>} Webhook information
 */
export const getWebhookInfo = async () => {
  try {
    const url = `${API_BASE}/getWebhookInfo`;
    const response = await fetch(url);
    const data = await response.json();

    return { success: data.ok, result: data.result };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default { sendOrderToTelegram, sendTelegramMessage, testBotConnection };