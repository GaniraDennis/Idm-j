import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser,
  faEnvelope,
  faPhone,
  faCreditCard,
  faHeart,
  faCheckCircle,
  faDollarSign,
  faCalendarAlt,
  faHome
} from '@fortawesome/free-solid-svg-icons';
import { motion } from 'motion/react';

export function PartnershipFormPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    partnershipType: 'monthly',
    amount: '',
    customAmount: '',
    designation: 'general',
    startDate: '',
    paymentMethod: 'credit',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    newsletter: true,
    updates: true,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare data for email
    const emailBody = `
NEW PARTNERSHIP/DONATION

DONOR INFORMATION:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}, ${formData.country}

PARTNERSHIP DETAILS:
Type: ${formData.partnershipType}
Amount: ${formData.amount === 'custom' ? formData.customAmount : formData.amount}
Designation: ${formData.designation}
Start Date: ${formData.startDate}
Payment Method: ${formData.paymentMethod}

Newsletter: ${formData.newsletter ? 'Yes' : 'No'}
Updates: ${formData.updates ? 'Yes' : 'No'}
    `.trim();

    // Prepare data for WhatsApp
    const whatsappMessage = `
*NEW PARTNERSHIP/DONATION*

*DONOR INFO:*
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}

*PARTNERSHIP:*
Type: ${formData.partnershipType}
Amount: ${formData.amount === 'custom' ? formData.customAmount : formData.amount}

*Please check email for full donation details*
    `.trim();

    // Send to email
    window.open(`mailto:info@idm.piranhajack.co.ke?subject=New Partnership - ${formData.firstName} ${formData.lastName}&body=${encodeURIComponent(emailBody)}`);
    
    // Send to WhatsApp after a brief delay
    setTimeout(() => {
      window.open(`https://wa.me/254721725753?text=${encodeURIComponent(whatsappMessage)}`);
    }, 500);
    
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const partnershipLevels = [
    { value: '50', label: '$50/month - Kingdom Builder', description: 'Support programme materials' },
    { value: '100', label: '$100/month - Disciple Maker', description: 'Partial student scholarship' },
    { value: '250', label: '$250/month - Leadership Partner', description: 'Full student scholarship' },
    { value: '500', label: '$500/month - Movement Builder', description: 'Support multiple students' },
    { value: 'custom', label: 'Custom Amount', description: 'Choose your own amount' },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-white to-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 bg-gradient-to-br from-[#7cb342] to-[#9ccc65] rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <FontAwesomeIcon icon={faCheckCircle} className="text-white text-5xl" />
            </motion.div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Thank You for Partnering!</h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your generous partnership will directly impact the lives of future Kingdom leaders. Together, we're raising up disciples who will transform communities and advance God's Kingdom.
            </p>
            <div className="p-8 bg-white rounded-2xl shadow-xl mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Partnership Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-4 bg-gradient-to-br from-[#6b46c1]/10 to-white rounded-xl">
                  <div className="text-3xl font-bold text-[#6b46c1] mb-2">100%</div>
                  <p className="text-gray-700">Goes to equipping leaders</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-[#7cb342]/10 to-white rounded-xl">
                  <div className="text-3xl font-bold text-[#7cb342] mb-2">12+</div>
                  <p className="text-gray-700">Students supported yearly</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-[#0891b2]/10 to-white rounded-xl">
                  <div className="text-3xl font-bold text-[#0891b2] mb-2">∞</div>
                  <p className="text-gray-700">Eternal Kingdom impact</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-gradient-to-r from-[#6b46c1]/10 to-[#7cb342]/10 rounded-xl mb-8">
              <p className="text-lg text-gray-700">
                <strong>What's Next:</strong> You'll receive a confirmation email with your partnership details and tax-deductible receipt. Our team will keep you updated monthly on the impact of your giving.
              </p>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-gradient-to-r from-[#6b46c1] to-[#8b5cf6] text-white font-bold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Return to Home
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7cb342]/10 text-[#7cb342] font-semibold rounded-full mb-6">
              <FontAwesomeIcon icon={faHeart} className="animate-heartbeat" />
              <span>Partner With Us</span>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Invest in Kingdom Leaders</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your partnership equips the next generation of disciples who will multiply God's Kingdom impact
            </p>
          </motion.div>

          {/* Partnership Impact Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {[
              { icon: faUser, number: '500+', label: 'Lives Impacted' },
              { icon: faCheckCircle, number: '50+', label: 'Leaders Trained' },
              { icon: faHeart, number: '100%', label: 'Kingdom Focused' },
            ].map((stat, index) => (
              <div key={index} className="p-6 bg-white rounded-xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <FontAwesomeIcon icon={stat.icon} className="text-4xl text-[#6b46c1] mb-4 animate-float" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            {/* Partnership Type */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Choose Your Partnership</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-4 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#6b46c1] transition-all duration-300">
                  <input
                    type="radio"
                    name="partnershipType"
                    value="monthly"
                    checked={formData.partnershipType === 'monthly'}
                    onChange={handleChange}
                    className="w-5 h-5 text-[#6b46c1]"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">Monthly Partnership</div>
                    <div className="text-sm text-gray-600">Ongoing impact, cancel anytime</div>
                  </div>
                  <div className="px-3 py-1 bg-[#7cb342] text-white text-sm font-bold rounded-full">Recommended</div>
                </label>
                <label className="flex items-center gap-4 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#6b46c1] transition-all duration-300">
                  <input
                    type="radio"
                    name="partnershipType"
                    value="onetime"
                    checked={formData.partnershipType === 'onetime'}
                    onChange={handleChange}
                    className="w-5 h-5 text-[#6b46c1]"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">One-Time Gift</div>
                    <div className="text-sm text-gray-600">Single donation to support the mission</div>
                  </div>
                </label>
              </div>
            </motion.div>

            {/* Partnership Amount */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Select Amount</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {partnershipLevels.map((level) => (
                  <label
                    key={level.value}
                    className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:border-[#6b46c1] hover:shadow-lg ${
                      formData.amount === level.value ? 'border-[#6b46c1] bg-[#6b46c1]/5' : 'border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="amount"
                      value={level.value}
                      checked={formData.amount === level.value}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <div className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
                        formData.amount === level.value ? 'border-[#6b46c1] bg-[#6b46c1]' : 'border-gray-400'
                      }`}>
                        {formData.amount === level.value && (
                          <FontAwesomeIcon icon={faCheckCircle} className="text-white text-xs" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 mb-1">{level.label}</div>
                        <div className="text-sm text-gray-600">{level.description}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              {formData.amount === 'custom' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 relative"
                >
                  <FontAwesomeIcon icon={faDollarSign} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="number"
                    name="customAmount"
                    value={formData.customAmount}
                    onChange={handleChange}
                    required={formData.amount === 'custom'}
                    min="10"
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Enter custom amount"
                  />
                </motion.div>
              )}
            </motion.div>

            {/* Designation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-8"
            >
              <label className="block text-gray-700 font-semibold mb-3">Designate Your Gift</label>
              <select
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 bg-white"
              >
                <option value="general">General Fund - Where needed most</option>
                <option value="scholarships">Student Scholarships</option>
                <option value="programme">Programme Development</option>
                <option value="materials">Learning Materials & Resources</option>
                <option value="outreach">Outreach & Marketing</option>
              </select>
            </motion.div>

            {/* Personal Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <FontAwesomeIcon icon={faUser} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="First Name *"
                    />
                  </div>
                  <div className="relative">
                    <FontAwesomeIcon icon={faUser} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="Last Name *"
                    />
                  </div>
                </div>

                <div className="relative">
                  <FontAwesomeIcon icon={faEnvelope} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Email Address *"
                  />
                </div>

                <div className="relative">
                  <FontAwesomeIcon icon={faPhone} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Phone Number (Optional)"
                  />
                </div>

                <div className="relative">
                  <FontAwesomeIcon icon={faHome} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Address *"
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="md:col-span-2 px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="City *"
                  />
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="State *"
                  />
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                    className="px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Zip *"
                  />
                </div>
              </div>
            </motion.div>

            {/* Payment Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Payment Information</h3>
              <div className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-200 mb-6">
                <div className="flex items-center gap-3 text-gray-700 mb-4">
                  <FontAwesomeIcon icon={faCreditCard} className="text-[#6b46c1]" />
                  <span className="font-semibold">Secure Payment - SSL Encrypted</span>
                </div>
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                      maxLength={19}
                      className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="Card Number *"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      required
                      maxLength={5}
                      className="px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="MM/YY *"
                    />
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                      maxLength={4}
                      className="px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="CVV *"
                    />
                  </div>
                </div>
              </div>

              {formData.partnershipType === 'monthly' && (
                <div className="relative">
                  <FontAwesomeIcon icon={faCalendarAlt} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                  />
                </div>
              )}
            </motion.div>

            {/* Preferences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-8 p-6 bg-gray-50 rounded-xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Stay Connected</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="updates"
                    checked={formData.updates}
                    onChange={handleChange}
                    className="w-5 h-5 text-[#6b46c1] rounded"
                  />
                  <span className="text-gray-700">Send me monthly impact updates</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleChange}
                    className="w-5 h-5 text-[#6b46c1] rounded"
                  />
                  <span className="text-gray-700">Subscribe to IDM newsletter</span>
                </label>
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-[#7cb342] to-[#9ccc65] text-white font-bold text-lg rounded-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 glow-green"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FontAwesomeIcon icon={faHeart} className="animate-heartbeat" />
              Complete Partnership
            </motion.button>

            <p className="text-center text-gray-600 text-sm mt-6">
              Your gift is tax-deductible. You will receive a receipt via email.
            </p>
          </form>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-12 text-center text-gray-600"
          >
            <div className="flex flex-wrap items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCheckCircle} className="text-[#7cb342]" />
                <span>Secure Processing</span>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCheckCircle} className="text-[#7cb342]" />
                <span>Tax Deductible</span>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCheckCircle} className="text-[#7cb342]" />
                <span>Cancel Anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}