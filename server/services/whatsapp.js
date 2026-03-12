import dotenv from 'dotenv';

dotenv.config();

// WhatsApp Business API integration
export const sendWhatsAppMessage = async ({ to, message, template }) => {
  const apiUrl = process.env.WHATSAPP_API_URL;
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!apiUrl || !token || !phoneNumberId) {
    console.log('WhatsApp API not configured');
    return null;
  }

  try {
    const response = await fetch(`${apiUrl}/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: to.replace(/\D/g, ''), // Remove non-digits
        type: template ? 'template' : 'text',
        ...(template 
          ? { template: { name: template.name, language: { code: template.language || 'pt_PT' } } }
          : { text: { body: message } }
        )
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'WhatsApp API error');
    }

    console.log('WhatsApp message sent:', data);
    return data;
  } catch (error) {
    console.error('WhatsApp send error:', error);
    throw error;
  }
};

// Generate WhatsApp click-to-chat URL
export const getWhatsAppChatUrl = (phoneNumber, message) => {
  const phone = phoneNumber || process.env.WHATSAPP_NUMBER || '';
  const encodedMessage = encodeURIComponent(message || 'Olá! Gostaria de saber mais sobre os vossos serviços.');
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodedMessage}`;
};

export default { sendWhatsAppMessage, getWhatsAppChatUrl };
