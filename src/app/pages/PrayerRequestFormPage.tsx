import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser,
  faEnvelope,
  faPrayingHands,
  faCheckCircle,
  faHeart,
  faHandHoldingHeart
} from '@fortawesome/free-solid-svg-icons';
import { motion } from 'motion/react';

export function PrayerRequestFormPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    urgent: false,
    request: '',
    anonymous: false,
    sharable: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare data for email
    const emailBody = `
NEW PRAYER REQUEST

NAME: ${formData.anonymous ? 'Anonymous' : formData.name}
EMAIL: ${formData.email}
PHONE: ${formData.phone || 'Not provided'}

CATEGORY: ${formData.category}
URGENT: ${formData.urgent ? 'YES - Please pray immediately' : 'No'}

PRAYER REQUEST:
${formData.request}

SHARABLE: ${formData.sharable ? 'Yes - Can share with prayer team' : 'No - Keep confidential'}
    `.trim();

    // Prepare data for WhatsApp
    const whatsappMessage = `
*NEW PRAYER REQUEST* ${formData.urgent ? '🚨 URGENT 🚨' : '🙏'}

*From:* ${formData.anonymous ? 'Anonymous' : formData.name}
*Category:* ${formData.category}

*Request:*
${formData.request}

*Please check email for full prayer details*
    `.trim();

    // Send to email
    window.open(`mailto:info@idm.piranhajack.co.ke?subject=Prayer Request${formData.urgent ? ' - URGENT' : ''}&body=${encodeURIComponent(emailBody)}`);
    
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

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-[#6b46c1]/5 via-white to-[#7cb342]/5">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <FontAwesomeIcon icon={faPrayingHands} className="text-white text-4xl" />
            </motion.div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">We're Praying for You</h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your prayer request has been received. Our team is committed to lifting you up in prayer. Remember, God hears you and cares deeply about every detail of your life.
            </p>
            
            <div className="p-8 bg-white rounded-2xl shadow-xl mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-[#7cb342] to-[#9ccc65] rounded-full flex items-center justify-center mx-auto mb-6">
                <FontAwesomeIcon icon={faHeart} className="text-white text-2xl animate-heartbeat" />
              </div>
              <blockquote className="text-xl italic text-gray-700 mb-4">
                "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."
              </blockquote>
              <p className="text-[#6b46c1] font-bold">— Philippians 4:6-7</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-gradient-to-br from-[#6b46c1]/10 to-white rounded-xl text-left">
                <h3 className="font-bold text-gray-900 mb-2">Prayer Team</h3>
                <p className="text-gray-600">Our dedicated prayer team will be interceding for you regularly</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-[#7cb342]/10 to-white rounded-xl text-left">
                <h3 className="font-bold text-gray-900 mb-2">Follow Up</h3>
                <p className="text-gray-600">We may reach out to check on you and see how God is working</p>
              </div>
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
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-[#6b46c1]/5 via-white to-[#7cb342]/5">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#6b46c1]/10 text-[#6b46c1] font-semibold rounded-full mb-6"
            >
              <FontAwesomeIcon icon={faPrayingHands} />
              <span>Prayer Request</span>
            </motion.div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">How Can We Pray for You?</h1>
            <p className="text-xl text-gray-600">
              We believe in the power of prayer. Share your request and let us stand with you in faith.
            </p>
          </motion.div>

          {/* Scripture */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 bg-gradient-to-r from-[#6b46c1]/10 to-[#7cb342]/10 rounded-2xl mb-12 text-center border-2 border-[#6b46c1]/20"
          >
            <div className="w-1 h-12 bg-[#6b46c1] mx-auto mb-6"></div>
            <p className="text-lg italic text-gray-700 mb-4">
              "The prayer of a righteous person is powerful and effective."
            </p>
            <p className="text-[#6b46c1] font-bold">— James 5:16</p>
            <div className="w-1 h-12 bg-[#6b46c1] mx-auto mt-6"></div>
          </motion.div>

          {/* Form */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleSubmit} 
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
          >
            <div className="space-y-6">
              {/* Personal Information */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
                <div className="space-y-6">
                  <div className="relative">
                    <FontAwesomeIcon icon={faUser} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required={!formData.anonymous}
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="Your Name *"
                    />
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
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="Phone Number (Optional)"
                    />
                  </div>
                </div>
              </div>

              {/* Prayer Request Details */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Prayer Request</h2>
                
                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-3">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 bg-white"
                  >
                    <option value="">Select a category *</option>
                    <option value="healing">Healing & Health</option>
                    <option value="family">Family & Relationships</option>
                    <option value="finances">Finances & Provision</option>
                    <option value="guidance">Guidance & Direction</option>
                    <option value="salvation">Salvation of Loved Ones</option>
                    <option value="spiritual">Spiritual Growth</option>
                    <option value="ministry">Ministry & Calling</option>
                    <option value="praise">Praise & Thanksgiving</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-3">
                    Share Your Prayer Request *
                  </label>
                  <textarea
                    name="request"
                    value={formData.request}
                    onChange={handleChange}
                    required
                    rows={8}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Tell us how we can pray for you... Be as specific as you'd like. God cares about every detail."
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Your request will be kept confidential unless you choose to share it.
                  </p>
                </div>

                {/* Options */}
                <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
                  <label className="flex items-start gap-4 cursor-pointer">
                    <input
                      type="checkbox"
                      name="urgent"
                      checked={formData.urgent}
                      onChange={handleChange}
                      className="w-5 h-5 mt-1 text-[#6b46c1] rounded"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">Urgent Request</div>
                      <div className="text-sm text-gray-600">
                        Check this if you need immediate prayer
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-4 cursor-pointer">
                    <input
                      type="checkbox"
                      name="anonymous"
                      checked={formData.anonymous}
                      onChange={handleChange}
                      className="w-5 h-5 mt-1 text-[#6b46c1] rounded"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">Submit Anonymously</div>
                      <div className="text-sm text-gray-600">
                        Your name won't be shared with our prayer team
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-4 cursor-pointer">
                    <input
                      type="checkbox"
                      name="sharable"
                      checked={formData.sharable}
                      onChange={handleChange}
                      className="w-5 h-5 mt-1 text-[#6b46c1] rounded"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">Share with Prayer Community</div>
                      <div className="text-sm text-gray-600">
                        Allow us to share your request (without personal details) with our wider prayer community
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-[#6b46c1] to-[#8b5cf6] text-white font-bold text-lg rounded-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FontAwesomeIcon icon={faHandHoldingHeart} className="animate-heartbeat" />
                Submit Prayer Request
              </motion.button>

              <p className="text-center text-gray-600 text-sm">
                All prayer requests are confidential and will be handled with care and respect.
              </p>
            </div>
          </motion.form>

          {/* Additional Information */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: faPrayingHands,
                title: 'Daily Prayer',
                description: 'Our team prays daily for every request received',
              },
              {
                icon: faHeart,
                title: 'Confidential',
                description: 'Your request is private and secure',
              },
              {
                icon: faCheckCircle,
                title: 'Follow Up',
                description: 'We may reach out to see how God is working',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className="text-4xl text-[#6b46c1] mb-4 animate-float"
                />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}