import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export function WhatsAppButton() {
  const phoneNumber = '254721725753'; // Kenya format: +254 (0)721 725753
  const defaultMessage = 'Hello! I would like to know more about Intentional Discipleship Movement.';
  
  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:shadow-[#25D366]/50 hover:scale-110 transition-all duration-300 animate-float group"
      aria-label="Contact us on WhatsApp"
    >
      <FontAwesomeIcon 
        icon={faWhatsapp} 
        className="text-white text-3xl group-hover:animate-wiggle" 
      />
      <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full animate-pulse"></span>
    </button>
  );
}
