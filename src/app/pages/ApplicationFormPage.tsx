import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faEnvelope, 
  faPhone, 
  faHome, 
  faGraduationCap, 
  faChurch, 
  faPaperPlane,
  faCheckCircle,
  faCalendar,
  faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';

export function ApplicationFormPage() {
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
    dateOfBirth: '',
    church: '',
    pastor: '',
    programme: '',
    howDidYouHear: '',
    reasonForApplying: '',
    testimony: '',
    spiritualGifts: '',
    leadershipExperience: '',
    availability: '',
    scholarshipNeeded: 'no',
    agreement: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare data for email
    const emailBody = `
NEW PROGRAMME APPLICATION

PERSONAL INFORMATION:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Date of Birth: ${formData.dateOfBirth}
Address: ${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}, ${formData.country}

CHURCH INFORMATION:
Church: ${formData.church}
Pastor: ${formData.pastor}
Programme: ${formData.programme}
How did you hear about us: ${formData.howDidYouHear}
Availability: ${formData.availability}

APPLICATION QUESTIONS:
Reason for Applying: ${formData.reasonForApplying}

Testimony: ${formData.testimony}

Spiritual Gifts: ${formData.spiritualGifts}

Leadership Experience: ${formData.leadershipExperience}

Scholarship Needed: ${formData.scholarshipNeeded}
    `.trim();

    // Prepare data for WhatsApp
    const whatsappMessage = `
*NEW PROGRAMME APPLICATION*

*PERSONAL INFO:*
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}

*CHURCH INFO:*
Church: ${formData.church}
Pastor: ${formData.pastor}
Programme: ${formData.programme}

*Please check email for full application details*
    `.trim();

    // Send to email
    window.open(`mailto:info@idm.piranhajack.co.ke?subject=New Programme Application - ${formData.firstName} ${formData.lastName}&body=${encodeURIComponent(emailBody)}`);
    
    // Send to WhatsApp after a brief delay
    setTimeout(() => {
      window.open(`https://wa.me/254721725753?text=${encodeURIComponent(whatsappMessage)}`);
    }, 500);
    
    setIsSubmitted(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-white to-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center animate-zoom-in">
            <div className="w-24 h-24 bg-gradient-to-br from-[#7cb342] to-[#9ccc65] rounded-full flex items-center justify-center mx-auto mb-8 animate-scale-pulse">
              <FontAwesomeIcon icon={faCheckCircle} className="text-white text-5xl" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Application Submitted!</h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Thank you for applying to the Intentional Discipleship Movement programme. We have received your application and will review it carefully.
            </p>
            <div className="p-8 bg-white rounded-2xl shadow-xl mb-8 text-left">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What Happens Next?</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-[#6b46c1] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Application Review</h3>
                    <p className="text-gray-600">Our team will review your application within 48-72 hours.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-[#6b46c1] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Interview Invitation</h3>
                    <p className="text-gray-600">If selected, you'll receive an email to schedule a video interview.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-[#6b46c1] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Final Decision</h3>
                    <p className="text-gray-600">You'll receive your acceptance decision within 2 weeks.</p>
                  </div>
                </div>
              </div>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-gradient-to-r from-[#6b46c1] to-[#8b5cf6] text-white font-bold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Programme Application</h1>
            <p className="text-xl text-gray-600">
              Take the first step toward Kingdom leadership
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex-1 flex items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    currentStep >= step 
                      ? 'bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] text-white scale-110' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step}
                  </div>
                  {step < 4 && (
                    <div className={`flex-1 h-2 mx-2 rounded transition-all duration-300 ${
                      currentStep > step ? 'bg-[#6b46c1]' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-600 px-2">
              <span className={currentStep === 1 ? 'font-bold text-[#6b46c1]' : ''}>Personal Info</span>
              <span className={currentStep === 2 ? 'font-bold text-[#6b46c1]' : ''}>Church Info</span>
              <span className={currentStep === 3 ? 'font-bold text-[#6b46c1]' : ''}>Application</span>
              <span className={currentStep === 4 ? 'font-bold text-[#6b46c1]' : ''}>Review</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-slide-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Personal Information</h2>
                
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
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Phone Number *"
                  />
                </div>

                <div className="relative">
                  <FontAwesomeIcon icon={faCalendar} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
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
                    placeholder="Street Address *"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="relative">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                      placeholder="City *"
                    />
                  </div>

                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="State/Province *"
                  />

                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Zip Code *"
                  />
                </div>

                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                  placeholder="Country *"
                />
              </div>
            )}

            {/* Step 2: Church Information */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-slide-right">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Church Information</h2>
                
                <div className="relative">
                  <FontAwesomeIcon icon={faChurch} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="text"
                    name="church"
                    value={formData.church}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Current Church or Ministry *"
                  />
                </div>

                <div className="relative">
                  <FontAwesomeIcon icon={faUser} className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="text"
                    name="pastor"
                    value={formData.pastor}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300"
                    placeholder="Pastor or Ministry Leader Name *"
                  />
                </div>

                <div className="relative">
                  <FontAwesomeIcon icon={faGraduationCap} className="absolute left-4 top-4 text-gray-400" />
                  <select
                    name="programme"
                    value={formData.programme}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 bg-white"
                  >
                    <option value="">Select Programme *</option>
                    <option value="7-month">7-Month Discipleship Programme</option>
                    <option value="digital">Digital Discipleship Course</option>
                    <option value="youth">Youth Discipleship Track</option>
                    <option value="women">Women in Leadership</option>
                    <option value="mentorship">Mentorship Programme</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">How did you hear about IDM? *</label>
                  <select
                    name="howDidYouHear"
                    value={formData.howDidYouHear}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 bg-white"
                  >
                    <option value="">Select an option</option>
                    <option value="friend">Friend or Family</option>
                    <option value="pastor">Pastor or Church Leader</option>
                    <option value="social">Social Media</option>
                    <option value="website">Website Search</option>
                    <option value="event">Event or Conference</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">Availability *</label>
                  <select
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 bg-white"
                  >
                    <option value="">Select your availability</option>
                    <option value="fulltime">Full-time commitment</option>
                    <option value="parttime">Part-time (evenings/weekends)</option>
                    <option value="flexible">Flexible schedule</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Application Questions */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-slide-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Application Questions</h2>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Why do you want to join this programme? (200-500 words) *
                  </label>
                  <textarea
                    name="reasonForApplying"
                    value={formData.reasonForApplying}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Share your motivations and goals..."
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Briefly share your testimony and relationship with Christ (200-500 words) *
                  </label>
                  <textarea
                    name="testimony"
                    value={formData.testimony}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Your faith journey..."
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    What spiritual gifts or ministry experience do you have?
                  </label>
                  <textarea
                    name="spiritualGifts"
                    value={formData.spiritualGifts}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Teaching, evangelism, leadership, etc..."
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Describe any leadership experience you have
                  </label>
                  <textarea
                    name="leadershipExperience"
                    value={formData.leadershipExperience}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:border-[#6b46c1] focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Church, community, workplace leadership..."
                  />
                </div>

                <div className="p-6 bg-gray-50 rounded-xl border-2 border-gray-200">
                  <label className="block text-gray-700 font-semibold mb-3">
                    Do you need scholarship assistance?
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="scholarshipNeeded"
                        value="no"
                        checked={formData.scholarshipNeeded === 'no'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#6b46c1]"
                      />
                      <span>No, I can pay the full programme fee</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="scholarshipNeeded"
                        value="partial"
                        checked={formData.scholarshipNeeded === 'partial'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#6b46c1]"
                      />
                      <span>Yes, I need partial scholarship assistance</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="scholarshipNeeded"
                        value="full"
                        checked={formData.scholarshipNeeded === 'full'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#6b46c1]"
                      />
                      <span>Yes, I need full scholarship assistance</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review and Submit */}
            {currentStep === 4 && (
              <div className="space-y-8 animate-slide-right">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Review Your Application</h2>
                
                <div className="space-y-6">
                  <div className="p-6 bg-gray-50 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                      <div><strong>Name:</strong> {formData.firstName} {formData.lastName}</div>
                      <div><strong>Email:</strong> {formData.email}</div>
                      <div><strong>Phone:</strong> {formData.phone}</div>
                      <div><strong>Location:</strong> {formData.city}, {formData.state}</div>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Church Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                      <div><strong>Church:</strong> {formData.church}</div>
                      <div><strong>Pastor:</strong> {formData.pastor}</div>
                      <div><strong>Programme:</strong> {formData.programme}</div>
                      <div><strong>Availability:</strong> {formData.availability}</div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-[#6b46c1]/5 to-[#7cb342]/5 rounded-xl border-2 border-[#6b46c1]/20">
                    <label className="flex items-start gap-4 cursor-pointer">
                      <input
                        type="checkbox"
                        name="agreement"
                        checked={formData.agreement}
                        onChange={handleChange}
                        required
                        className="w-6 h-6 mt-1 text-[#6b46c1] rounded"
                      />
                      <span className="text-gray-700 leading-relaxed">
                        I confirm that all information provided is accurate and complete. I understand that IDM reserves the right to verify all information and that false information may result in application denial or programme removal. I commit to participating fully if accepted. *
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12 pt-8 border-t-2 border-gray-200">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-8 py-4 border-2 border-[#6b46c1] text-[#6b46c1] font-bold rounded-lg hover:bg-[#6b46c1] hover:text-white transition-all duration-300"
                >
                  Previous
                </button>
              )}
              
              <div className="ml-auto">
                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-4 bg-gradient-to-r from-[#6b46c1] to-[#8b5cf6] text-white font-bold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-3"
                  >
                    Next Step
                    <FontAwesomeIcon icon={faPaperPlane} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!formData.agreement}
                    className={`px-8 py-4 bg-gradient-to-r from-[#7cb342] to-[#9ccc65] text-white font-bold rounded-lg transition-all duration-300 flex items-center gap-3 ${
                      formData.agreement
                        ? 'hover:shadow-xl hover:scale-105 glow-green'
                        : 'opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <FontAwesomeIcon icon={faPaperPlane} />
                    Submit Application
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}