import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faPhone, 
  faMapMarkerAlt, 
  faPaperPlane, 
  faCheckCircle 
} from '@fortawesome/free-solid-svg-icons';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare data for email and WhatsApp
    const emailBody = `
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}
Message: ${formData.message}
    `.trim();
    
    const whatsappMessage = `
*New Contact Form Submission*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Subject:* ${formData.subject}
*Message:* ${formData.message}
    `.trim();
    
    // Send to email
    window.open(`mailto:info@idm.piranhajack.co.ke?subject=Contact Form: ${formData.subject}&body=${encodeURIComponent(emailBody)}`);
    
    // Send to WhatsApp after a brief delay
    setTimeout(() => {
      window.open(`https://wa.me/254721725753?text=${encodeURIComponent(whatsappMessage)}`);
    }, 500);
    
    // Show success message
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#1e293b] to-[#334155] text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              We'd love to hear from you. Reach out with questions, partnership inquiries, or prayer requests.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="peer w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 placeholder-transparent"
                    placeholder="Full Name"
                  />
                  <label className="absolute left-4 -top-3 bg-white px-2 text-sm font-semibold text-gray-600 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-[#6b46c1] transition-all duration-300">
                    Full Name *
                  </label>
                </div>

                {/* Email Field */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="peer w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 placeholder-transparent"
                    placeholder="Email Address"
                  />
                  <label className="absolute left-4 -top-3 bg-white px-2 text-sm font-semibold text-gray-600 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-[#6b46c1] transition-all duration-300">
                    Email Address *
                  </label>
                </div>

                {/* Subject Field */}
                <div className="relative">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 bg-white"
                  >
                    <option value="">Select a subject *</option>
                    <option value="programme">Programme Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="church">Church Training Request</option>
                    <option value="volunteer">Volunteer Interest</option>
                    <option value="general">General Question</option>
                    <option value="prayer">Prayer Request</option>
                  </select>
                </div>

                {/* Message Field */}
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="peer w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 placeholder-transparent resize-none"
                    placeholder="Your Message"
                  />
                  <label className="absolute left-4 -top-3 bg-white px-2 text-sm font-semibold text-gray-600 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-[#6b46c1] transition-all duration-300">
                    Your Message *
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`w-full py-4 bg-gradient-to-r from-[#6b46c1] to-[#8b5cf6] text-white font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    isSubmitted
                      ? 'opacity-75 cursor-not-allowed'
                      : 'hover:shadow-xl hover:scale-105'
                  }`}
                >
                  {isSubmitted ? (
                    <>
                      <FontAwesomeIcon icon={faCheckCircle} className="w-5 h-5" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faPaperPlane} className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              {/* Success Message */}
              {isSubmitted && (
                <div className="mt-6 p-4 bg-[#7cb342]/10 border-2 border-[#7cb342] rounded-lg animate-fade-in">
                  <p className="text-[#7cb342] font-semibold text-center">
                    Thank you! We'll be in touch soon.
                  </p>
                </div>
              )}
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-10">
                We're here to answer questions, provide guidance, and connect you with the resources you need.
              </p>

              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl hover:shadow-lg transition-all duration-300 animate-scale-in delay-100">
                  <div className="w-12 h-12 bg-[#6b46c1] rounded-lg flex items-center justify-center flex-shrink-0 animate-pulse-strong">
                    <FontAwesomeIcon icon={faEnvelope} className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                    <a
                      href="mailto:info@idm.piranhajack.co.ke"
                      className="text-gray-600 hover:text-[#6b46c1] transition-colors underline-sweep"
                    >
                      info@idm.piranhajack.co.ke
                    </a>
                    <p className="text-sm text-gray-500 mt-1">We respond within 24 hours</p>
                  </div>
                </div>

                {/* Phone / WhatsApp */}
                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl hover:shadow-lg transition-all duration-300 animate-scale-in delay-200">
                  <div className="w-12 h-12 bg-[#25D366] rounded-lg flex items-center justify-center flex-shrink-0 animate-pulse-strong">
                    <FontAwesomeIcon icon={faPhone} className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Phone / WhatsApp</h3>
                    <a
                      href="tel:+254721725753"
                      className="text-gray-600 hover:text-[#25D366] transition-colors underline-sweep"
                    >
                      +254 721 725753
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Available during business hours</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl hover:shadow-lg transition-all duration-300 animate-scale-in delay-300">
                  <div className="w-12 h-12 bg-[#0891b2] rounded-lg flex items-center justify-center flex-shrink-0 animate-pulse-strong">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Location</h3>
                    <p className="text-gray-600">Karuna Close, Westlands</p>
                    <p className="text-gray-600">Nairobi, Kenya</p>
                    <p className="text-sm text-gray-500 mt-1">Serving across East Africa</p>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="mt-12 p-6 bg-gradient-to-br from-[#6b46c1]/5 to-[#7cb342]/5 rounded-xl border border-gray-200 animate-fade-in delay-400">
                <h3 className="font-bold text-gray-900 mb-4">Office Hours</h3>
                <div className="space-y-2 text-gray-600">
                  <p className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span className="font-semibold">8:00 AM - 5:00 PM EAT</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="font-semibold">By Appointment</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="font-semibold">Closed</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Visit Our Office</h2>
              <p className="text-xl text-gray-600">
                Located in Westlands, Nairobi - We'd love to meet you in person
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Map */}
              <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 animate-scale-in">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7932831789144!2d36.80773731475398!3d-1.2920659990630842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d67e1e2e8d%3A0x7d5f5e8f8f8f8f8f!2sKaruna%20Close%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1234567890123!5m2!1sen!2ske"
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="IDM Office Location"
                  className="w-full h-[500px]"
                ></iframe>
              </div>

              {/* Location Details */}
              <div className="space-y-6 animate-slide-right">
                <div className="p-8 bg-gradient-to-br from-[#6b46c1]/10 to-[#7cb342]/10 rounded-2xl border-2 border-[#6b46c1]/20">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] rounded-full flex items-center justify-center mb-4 animate-pulse-strong">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="text-white text-2xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Address</h3>
                    <div className="space-y-2 text-gray-700">
                      <p className="font-semibold">Karuna Close</p>
                      <p>Westlands</p>
                      <p>Nairobi, Kenya</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t-2 border-gray-300">
                    <h4 className="font-bold text-gray-900 mb-3">Getting Here</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Near Westlands Roundabout</li>
                      <li>• Ample parking available</li>
                      <li>• Accessible by public transport</li>
                      <li>• Close to Sarit Centre</li>
                    </ul>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Karuna+Close+14+Westlands+Nairobi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#6b46c1] to-[#8b5cf6] text-white font-bold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                    Get Directions
                  </a>
                </div>

                <div className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <FontAwesomeIcon icon={faPhone} className="text-[#7cb342]" />
                    Call Before Visiting
                  </h4>
                  <p className="text-sm text-gray-600">
                    Please call or WhatsApp us before your visit to ensure someone is available to meet you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prayer Request Section */}
      <section className="py-24 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Need Prayer?</h2>
            <p className="text-xl mb-8 text-white/90">
              We believe in the power of prayer. Share your request with us, and our team will be praying for you.
            </p>
            <button 
              onClick={() => onNavigate('prayer')}
              className="px-8 py-4 bg-white text-[#6b46c1] font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Submit a Prayer Request
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}