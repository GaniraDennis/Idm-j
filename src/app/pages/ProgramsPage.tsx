import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChevronDown,
  faChevronRight,
  faCheckCircle,
  faClock,
  faUsers,
  faBook,
  faGraduationCap,
  faChurch,
  faBriefcase,
  faUserGraduate,
  faHandshake,
  faCrown,
  faMobileAlt
} from '@fortawesome/free-solid-svg-icons';

interface ProgramsPageProps {
  onNavigate: (page: string) => void;
}

export function ProgramsPage({ onNavigate }: ProgramsPageProps) {
  const [expandedSection, setExpandedSection] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#1e293b] to-[#334155] text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Comprehensive discipleship pathways designed to equip you for Kingdom impact
            </p>
          </div>
        </div>
      </section>

      {/* 7-Month Programme - Detailed */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 bg-[#6b46c1]/10 text-[#6b46c1] font-semibold rounded-full mb-6 animate-pulse-strong">
                Flagship Programme
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                7-Month Discipleship Programme
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A transformative journey from foundation to formation to leadership
              </p>
            </div>

            {/* Programme Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 fade-in-up-stagger">
              {[
                { icon: faClock, label: 'Duration', value: '7 Months' },
                { icon: faUsers, label: 'Format', value: 'Cohort-based' },
                { icon: faBook, label: 'Type', value: 'Intensive' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <FontAwesomeIcon icon={stat.icon} className="text-4xl text-[#6b46c1] mb-3 animate-float" />
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Accordion Sections */}
            <div className="space-y-4">
              {[
                {
                  phase: 'Phase 1: Kingdom Foundations',
                  duration: '2 Months',
                  description: 'Deep theological grounding in the Gospel and Kingdom worldview',
                  topics: [
                    'Gospel Essentials: Substitutionary Atonement, Justification, Sanctification',
                    'Kingdom Theology: Already/Not Yet, Kingdom Ethics',
                    'Biblical Worldview: Creation, Fall, Redemption, Restoration',
                    'Doctrine of God: Trinity, Attributes, Sovereignty',
                    'Systematic Theology Foundations',
                  ],
                  outcomes: [
                    'Articulate the Gospel with clarity and conviction',
                    'Understand the Kingdom of God biblically',
                    'Develop a robust biblical worldview',
                  ],
                },
                {
                  phase: 'Phase 2: Practical Ministry Training',
                  duration: '2 Months',
                  description: 'Hands-on equipping for effective, Spirit-led ministry',
                  topics: [
                    'Evangelism & Apologetics: Sharing faith with boldness',
                    'Biblical Teaching & Preaching: Rightly dividing the Word',
                    'Prayer & Spiritual Warfare: Walking in authority',
                    'Gifts of the Spirit: Discernment and operation',
                    'Pastoral Care & Counseling: Ministering to the broken',
                  ],
                  outcomes: [
                    'Share the Gospel effectively in any context',
                    'Teach Scripture with accuracy and power',
                    'Minister in the gifts of the Holy Spirit',
                  ],
                },
                {
                  phase: 'Phase 3: Leadership Development',
                  duration: '3 Months',
                  description: 'Formation in character, vision, and multiplication mindset',
                  topics: [
                    'Leadership Foundations: Servant leadership, authority, and influence',
                    'Vision Casting & Strategic Planning',
                    'Discipleship & Multiplication: Making disciples who make disciples',
                    'Character Formation: Integrity, humility, faithfulness',
                    'Ministry Practicum: Real-world application',
                  ],
                  outcomes: [
                    'Lead with Christ-centered character',
                    'Cast vision and mobilize others',
                    'Multiply disciples intentionally',
                  ],
                },
              ].map((section, index) => (
                <div
                  key={index}
                  className="border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#6b46c1] transition-all duration-300"
                >
                  <button
                    onClick={() => setExpandedSection(expandedSection === index ? null : index)}
                    className="w-full p-6 bg-gradient-to-r from-gray-50 to-white hover:from-[#6b46c1]/5 hover:to-[#7cb342]/5 transition-all duration-300 flex items-center justify-between"
                  >
                    <div className="text-left">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-gray-900">{section.phase}</h3>
                        <span className="px-3 py-1 bg-[#7cb342] text-white rounded-full text-sm font-semibold">
                          {section.duration}
                        </span>
                      </div>
                      <p className="text-gray-600">{section.description}</p>
                    </div>
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={`w-6 h-6 text-[#6b46c1] transition-transform duration-300 flex-shrink-0 ${
                        expandedSection === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      expandedSection === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-6 bg-white border-t-2 border-gray-100">
                      <div className="mb-6">
                        <h4 className="text-lg font-bold text-gray-900 mb-4">What You'll Learn</h4>
                        <ul className="space-y-3">
                          {section.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-start gap-3">
                              <FontAwesomeIcon icon={faCheckCircle} className="w-5 h-5 text-[#7cb342] flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-4">Expected Outcomes</h4>
                        <ul className="space-y-3">
                          {section.outcomes.map((outcome, outcomeIndex) => (
                            <li key={outcomeIndex} className="flex items-start gap-3">
                              <div className="w-2 h-2 bg-[#6b46c1] rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-700 font-medium">{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Application CTA */}
            <div className="mt-12 p-8 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] rounded-2xl text-white text-center">
              <h3 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h3>
              <p className="text-lg mb-6 text-white/90">
                Applications are now open for our next cohort
              </p>
              <button 
                onClick={() => onNavigate('application')}
                className="px-8 py-4 bg-white text-[#6b46c1] font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
              >
                Apply Now
                <FontAwesomeIcon icon={faChevronRight} className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Other Programs */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Additional Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Multiple pathways for growth and equipping
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: 'Digital Discipleship Course',
                description: 'Self-paced online learning for those unable to join the intensive programme',
                duration: 'Self-paced',
                format: 'Online',
                icon: faMobileAlt,
              },
              {
                title: 'Church Leadership Training',
                description: 'Customized training for pastors and church leadership teams',
                duration: '3-6 months',
                format: 'On-site/Hybrid',
                icon: faChurch,
              },
              {
                title: 'Marketplace Ministry Workshop',
                description: 'Equipping professionals to live out Kingdom values in the workplace',
                duration: '1-2 days',
                format: 'Workshop',
                icon: faBriefcase,
              },
              {
                title: 'Youth Discipleship Track',
                description: 'Age-appropriate formation for teenagers and young adults',
                duration: '4 months',
                format: 'Cohort',
                icon: faUserGraduate,
              },
              {
                title: 'Mentorship Programme',
                description: 'One-on-one discipleship with experienced Kingdom leaders',
                duration: '6-12 months',
                format: '1-on-1',
                icon: faHandshake,
              },
              {
                title: 'Women in Leadership',
                description: 'Empowering women to lead with biblical wisdom and Kingdom authority',
                duration: '5 months',
                format: 'Cohort',
                icon: faCrown,
              },
            ].map((program, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200 hover:border-[#7cb342]"
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={program.icon} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{program.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faClock} className="w-4 h-4" />
                    {program.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
                    {program.format}
                  </span>
                </div>
                <button className="text-[#6b46c1] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More
                  <FontAwesomeIcon icon={faChevronRight} className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Training */}
      <section className="py-24 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Bring IDM to Your Church or Organization
            </h2>
            <p className="text-xl mb-8 text-white/90">
              We offer customized discipleship training designed for your specific context and needs
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-8 py-4 bg-white text-[#6b46c1] font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                Request Training
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-[#6b46c1] transition-all duration-300 hover:scale-105">
                Book a Workshop
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}