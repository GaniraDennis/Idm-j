import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronRight, 
  faGraduationCap, 
  faChurch, 
  faHandHoldingHeart, 
  faUsers 
} from '@fortawesome/free-solid-svg-icons';

interface GetInvolvedPageProps {
  onNavigate: (page: string) => void;
}

export function GetInvolvedPage({ onNavigate }: GetInvolvedPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#1e293b] to-[#334155] text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Get Involved</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Join the movement. Grow in Christ. Lead with purpose.
            </p>
          </div>
        </div>
      </section>

      {/* Main Ways to Get Involved */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Four Ways to Join the Movement
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're a student, leader, church, or supporter—there's a place for you
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: faGraduationCap,
                title: 'Join a Programme',
                description: 'Dive deep into intentional discipleship through our comprehensive training programmes',
                benefits: [
                  'Biblical depth and theological grounding',
                  'Practical ministry skills',
                  'Community of like-minded believers',
                  'Mentorship from proven leaders',
                ],
                cta: 'Apply Now',
                action: () => onNavigate('application'),
                gradient: 'from-[#6b46c1] to-[#8b5cf6]',
              },
              {
                icon: faChurch,
                title: 'Bring IDM to Your Church',
                description: 'Partner with us to bring comprehensive discipleship training to your congregation',
                benefits: [
                  'Customized curriculum for your context',
                  'On-site or hybrid delivery options',
                  'Equip your members for ministry',
                  'Multiply disciples in your community',
                ],
                cta: 'Request Training',
                action: () => onNavigate('contact'),
                gradient: 'from-[#7cb342] to-[#9ccc65]',
              },
              {
                icon: faHandHoldingHeart,
                title: 'Partner With Us',
                description: 'Support the mission of raising Kingdom leaders through financial partnership',
                benefits: [
                  'Invest in future Kingdom leaders',
                  'Sponsor a student scholarship',
                  'Fund programme development',
                  'Monthly updates on impact',
                ],
                cta: 'Become a Partner',
                action: () => onNavigate('partnership'),
                gradient: 'from-[#0891b2] to-[#06b6d4]',
              },
              {
                icon: faUsers,
                title: 'Volunteer',
                description: 'Use your gifts to serve in the ministry and help equip the next generation',
                benefits: [
                  'Serve as a mentor or coach',
                  'Support programme logistics',
                  'Share your expertise',
                  'Make a lasting impact',
                ],
                cta: 'Get Involved',
                action: () => onNavigate('contact'),
                gradient: 'from-[#f59e0b] to-[#fbbf24]',
              },
            ].map((option, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-gray-200"
              >
                <div className={`h-2 bg-gradient-to-r ${option.gradient}`}></div>
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${option.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <FontAwesomeIcon icon={option.icon} className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{option.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{option.description}</p>
                  
                  <div className="mb-8">
                    <h4 className="font-bold text-gray-900 mb-3">What You'll Get:</h4>
                    <ul className="space-y-2">
                      {option.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start gap-2">
                          <FontAwesomeIcon icon={faChevronRight} className="w-5 h-5 text-[#7cb342] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={option.action}
                    className={`w-full py-4 bg-gradient-to-r ${option.gradient} text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2`}
                  >
                    {option.cta}
                    <FontAwesomeIcon icon={faChevronRight} className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonial Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                What Students Are Saying
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  quote: "This programme didn't just give me information—it transformed how I see Jesus, His Kingdom, and my calling. I'm not the same person I was 7 months ago.",
                  name: 'Sarah M.',
                  role: 'Programme Graduate',
                },
                {
                  quote: "I finally understand what it means to be a disciple who makes disciples. IDM gave me the tools, clarity, and confidence to lead.",
                  name: 'David K.',
                  role: 'Church Leader',
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="p-8 bg-white rounded-2xl shadow-lg border-l-4 border-[#7cb342]"
                >
                  <p className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Levels */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Partnership Levels
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every gift makes a Kingdom impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                level: 'Kingdom Builder',
                amount: '$50/month',
                impact: 'Support programme materials and resources',
                color: 'border-gray-300',
              },
              {
                level: 'Disciple Maker',
                amount: '$100/month',
                impact: 'Sponsor a student partial scholarship',
                color: 'border-[#7cb342]',
                featured: true,
              },
              {
                level: 'Leadership Partner',
                amount: '$250+/month',
                impact: 'Fund a full student scholarship',
                color: 'border-[#6b46c1]',
              },
            ].map((tier, index) => (
              <div
                key={index}
                className={`relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 ${tier.color} ${
                  tier.featured ? 'scale-105 bg-gradient-to-br from-[#7cb342]/5 to-white' : ''
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#7cb342] text-white text-sm font-bold rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.level}</h3>
                <p className="text-4xl font-bold text-[#6b46c1] mb-6">{tier.amount}</p>
                <p className="text-gray-600 leading-relaxed mb-8">{tier.impact}</p>
                <button className="w-full py-3 bg-[#6b46c1] text-white font-semibold rounded-lg hover:bg-[#5a3ba8] transition-all duration-300">
                  Choose This Level
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Want to make a one-time gift or give a different amount?
            </p>
            <button className="px-8 py-3 border-2 border-[#6b46c1] text-[#6b46c1] font-semibold rounded-lg hover:bg-[#6b46c1] hover:text-white transition-all duration-300">
              Custom Gift Amount
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {[
                {
                  question: 'Do I need theological training to join the programme?',
                  answer: 'No! Our programmes are designed for believers at all levels. We meet you where you are and equip you for where God is calling you.',
                },
                {
                  question: 'Is the programme available online?',
                  answer: 'Yes! We offer both in-person cohorts and digital options for those who cannot attend in person.',
                },
                {
                  question: 'How do I apply?',
                  answer: 'Click "Apply Now" on any programme page, fill out the application form, and our team will be in touch within 48 hours.',
                },
                {
                  question: 'Are scholarships available?',
                  answer: 'Yes! We offer partial and full scholarships based on need. Financial constraints should never prevent anyone from pursuing discipleship.',
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The Kingdom Needs You
          </h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-white/90">
            Equipped. Grounded. Ready to lead.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => onNavigate('application')}
              className="px-8 py-4 bg-white text-[#6b46c1] font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Apply for a Programme
            </button>
            <button 
              onClick={() => onNavigate('partnership')}
              className="px-8 py-4 bg-[#7cb342] text-white font-bold rounded-lg hover:bg-[#689f38] transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Become a Partner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}