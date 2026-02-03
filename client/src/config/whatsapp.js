// WhatsApp Business Configuration
// Update this file with your business WhatsApp number

export const WHATSAPP_CONFIG = {
    // Your WhatsApp Business number (include country code without + or spaces)
    // Examples:
    // UAE: '971501234567'
    // USA: '12025551234'
    // UK: '447911123456'
    // India: '919876543210'
    // ⚠️ IMPORTANT: Update this with your actual WhatsApp Business number before deployment
    phoneNumber: '1234567890', // TODO: Replace with your actual WhatsApp number

    // Default message template
    messageTemplate: (product, selectedColor = null) => {
        let message = `Hello! I'm interested in this luxury watch:

*${product.name}*
Category: ${product.category}
Price: AED ${product.price.toLocaleString()}`;

        if (selectedColor) {
            message += `\nColor: ${selectedColor}`;
        }

        message += `\n\nI would like to know more details about this product.`;
        return message;
    }
};

// Helper function to send WhatsApp message
export const sendWhatsAppEnquiry = (product, selectedColor = null) => {
    const message = WHATSAPP_CONFIG.messageTemplate(product, selectedColor);
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
};
