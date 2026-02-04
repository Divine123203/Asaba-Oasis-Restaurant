// Telegram Service for Asaba Oasis Restaurant

// INSTRUCTIONS for the User:
// 1. Open Telegram and search for "BotFather".
// 2. Type /newbot and follow instructions to get your BOT_TOKEN.
// 3. Search for "IDBot" (or @userinfobot) and type /start to get your CHAT_ID (User ID).
// 4. Replace the values below with your specific keys.

const BOT_TOKEN = '8213729605:AAFQn37iKOSGCri7a638j7RARW5ZNaZMIyg';
const CHAT_ID = '8443357273';

export const sendOrderToTelegram = async (orderDetails) => {
    if (!BOT_TOKEN) {
        console.error("Telegram Bot Token not set!");
        return { success: false, error: "Configuration missing" };
    }

    const { customer, items, total, orderId, serviceType } = orderDetails;

    // Format the items list
    const itemsList = items.map(item =>
        `• ${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}`
    ).join('\n');

    // Create the message text
    const message = `
🔔 *NEW ORDER #${orderId}*
--------------------------------
👤 *Customer:* ${customer.name}
📞 *Phone:* ${customer.phone}
🍽 *Service:* ${serviceType}
--------------------------------
*Order Details:*
${itemsList}

💰 *TOTAL: ₦${total.toLocaleString()}*
--------------------------------
Time: ${new Date().toLocaleTimeString()}
    `;

    // Construct the URL
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'Markdown',
                // Inline buttons for the CEO to click (Note: These won't actively trigger a web change without a backend webhook)
                reply_markup: {
                    inline_keyboard: [
                        [
                            { text: "✅ Accept Order", callback_data: `accept_${orderId}` },
                            { text: "❌ Reject", callback_data: `reject_${orderId}` }
                        ]
                    ]
                }
            })
        });

        const data = await response.json();
        return { success: data.ok, data };
    } catch (error) {
        console.error("Error sending to Telegram:", error);
        return { success: false, error };
    }
};

// Polls for updates to check if the specific order button was clicked
export const checkOrderStatus = async (orderId) => {
    if (!BOT_TOKEN) return null;

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.ok && data.result) {
            // Look for callback_queries (button clicks)
            const relevantUpdate = data.result.reverse().find(update => {
                if (update.callback_query) {
                    const data = update.callback_query.data;
                    // Check if it matches our order
                    return data === `accept_${orderId}` || data === `reject_${orderId}`;
                }
                return false;
            });

            if (relevantUpdate) {
                const action = relevantUpdate.callback_query.data;
                const messageId = relevantUpdate.callback_query.message.message_id;
                const chatId = relevantUpdate.callback_query.message.chat.id;

                // Provide feedback on Telegram (Remove buttons and update text)
                // We fire this and don't wait for it, to keep UI snappy.
                // Provide feedback on Telegram (Update original message to show Accepted/Rejected)
                if (action.includes('accept') || action.includes('reject')) {
                    const originalText = relevantUpdate.callback_query.message.text || "";

                    // Only update if it hasn't been already updated
                    if (!originalText.includes('✅') && !originalText.includes('❌')) {
                        const isAccepted = action.includes('accept');
                        const statusEmoji = isAccepted ? '✅' : '❌';
                        const statusText = isAccepted ? 'ORDER ACCEPTED' : 'ORDER REJECTED';

                        // Replace the "NEW ORDER" title with the status
                        const newText = originalText.replace(/🔔 \*NEW ORDER/, `${statusEmoji} *${statusText}`);

                        fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                chat_id: chatId,
                                message_id: messageId,
                                text: newText,
                                parse_mode: 'Markdown',
                                reply_markup: { inline_keyboard: [] } // Remove the buttons
                            })
                        }).catch(e => console.error("Error editing Telegram message:", e));
                    }
                }

                if (action.includes('accept')) return 'accepted';
                if (action.includes('reject')) return 'rejected';
            }
        }
    } catch (error) {
        console.error("Error polling Telegram:", error);
    }
    return null; // No status change found
};

export const notifyOrderCancelled = async (orderId, customerName) => {
    if (!BOT_TOKEN) return;

    const message = `⚠️ *ORDER CANCELLED*
--------------------------------
Order #${orderId} for *${customerName}* has been cancelled by the customer.`;

    try {
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'Markdown'
            })
        });
    } catch (error) {
        console.error("Error sending cancellation to Telegram:", error);
    }
};
