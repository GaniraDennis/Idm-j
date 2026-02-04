import { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBook,
  faUsers,
  faBullseye,
  faHeart,
  faChevronRight,
  faCheck,
  faStar,
  faMobileAlt,
  faCrown,
  faBolt,
  faHandshake
} from '@fortawesome/free-solid-svg-icons';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);

    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all elements with 'scroll-animate' class
    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e293b] via-[#334155] to-[#475569] text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#7cb342]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#6b46c1]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <div className="hero-text-reveal space-y-8 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6"
            >
              <FontAwesomeIcon icon={faStar} className="text-[#7cb342] animate-float" />
              <span className="text-sm font-medium">Kingdom-Focused Leadership Development</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
            >
              Raising Kingdom
              <span className="block text-[#7cb342] mt-2">Leaders</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Intentional Discipleship. Bold Faith. Purposeful Leadership.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
            >
              <button
                onClick={() => onNavigate('get-involved')}
                className="group relative px-8 py-4 bg-[#7cb342] text-white font-bold rounded-lg overflow-hidden hover:shadow-2xl hover:shadow-[#7cb342]/50 transition-all duration-300 hover:scale-105 ripple glow-green"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Join the Movement
                  <FontAwesomeIcon icon={faChevronRight} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#689f38] to-[#7cb342] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>

              <button
                onClick={() => onNavigate('application')}
                className="group px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-gray-900 transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center justify-center gap-2">
                  Apply for the 7-Month Programme
                  <FontAwesomeIcon icon={faChevronRight} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Why IDM Exists */}
      <section className="py-24 bg-white scroll-animate opacity-0 translate-y-20 transition-all duration-1000">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-slide-up">
              Why IDM Exists
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              We exist to form disciples who don't just know about Jesus, but who are transformed by Him and equipped to lead others in His Kingdom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto fade-in-up-stagger">
            {[
              {
                icon: faBook,
                title: 'Know the Gospel deeply',
                description: 'Ground your faith in solid biblical understanding',
              },
              {
                icon: faBullseye,
                title: 'Understand the Kingdom of God',
                description: 'See how God\'s Kingdom breaks into every area of life',
              },
              {
                icon: faHeart,
                title: 'Live out faith boldly',
                description: 'Walk in obedience with courage and conviction',
              },
              {
                icon: faUsers,
                title: 'Lead with Christ-centered influence',
                description: 'Multiply disciples who make disciples',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-[#6b46c1]/5 hover:to-[#7cb342]/5 transition-all duration-500 hover:shadow-xl border border-transparent hover:border-[#7cb342]/30 cursor-pointer"
              >
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 bg-[#7cb342] rounded-xl flex items-center justify-center mb-6"
                >
                  <FontAwesomeIcon icon={item.icon} className="text-2xl text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7-Month Programme Highlight */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white scroll-animate opacity-0 translate-y-20 transition-all duration-1000">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              7-Month Discipleship Programme
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive journey from foundation to formation to leadership
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                phase: 'Phase 1',
                duration: '2 Months',
                title: 'Kingdom Foundations',
                description: 'Deep dive into Gospel truth, biblical theology, and the Kingdom worldview',
                color: 'from-[#6b46c1] to-[#8b5cf6]',
              },
              {
                phase: 'Phase 2',
                duration: '2 Months',
                title: 'Practical Ministry Training',
                description: 'Hands-on equipping in evangelism, teaching, and Spirit-led ministry',
                color: 'from-[#7cb342] to-[#9ccc65]',
              },
              {
                phase: 'Phase 3',
                duration: '3 Months',
                title: 'Leadership Development',
                description: 'Formation in character, vision, and multiplication mindset',
                color: 'from-[#0891b2] to-[#06b6d4]',
              },
            ].map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group relative bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-200 cursor-pointer"
              >
                <div className={`h-2 bg-gradient-to-r ${program.color} animate-gradient`}></div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                      {program.phase}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold animate-pulse-strong">
                      {program.duration}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{program.description}</p>
                  <div className="flex items-center text-[#7cb342] font-semibold group-hover:translate-x-2 transition-transform">
                    Learn More
                    <FontAwesomeIcon icon={faChevronRight} className="ml-2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('programs')}
              className="px-8 py-4 bg-[#6b46c1] text-white font-bold rounded-lg hover:bg-[#5a3ba8] transition-all duration-300 hover:scale-105 hover:shadow-xl glow"
            >
              View Full Programme Details
            </button>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 bg-white scroll-animate opacity-0 translate-y-20 transition-all duration-1000">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive discipleship through multiple pathways
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Digital Discipleship',
                description: 'Online courses, resources, and community for believers worldwide',
                icon: faMobileAlt,
              },
              {
                title: 'Leadership Development',
                description: 'Intensive training for those called to lead in ministry and marketplace',
                icon: faCrown,
              },
              {
                title: 'Ministry Training',
                description: 'Practical equipping in evangelism, teaching, and spiritual formation',
                icon: faBolt,
              },
              {
                title: 'Mentorship & Discipleship',
                description: 'One-on-one and small group journeys of intentional growth',
                icon: faHandshake,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="group p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#7cb342] cursor-pointer"
              >
                <motion.div 
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl mb-6 text-[#6b46c1]"
                >
                  <FontAwesomeIcon icon={item.icon} />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join IDM */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black text-white scroll-animate opacity-0 translate-y-20 transition-all duration-1000">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Join IDM
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              This is not just another program. This is formation for a lifetime of Kingdom impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              'Biblical depth that goes beyond surface-level faith',
              'Practical training for real-world ministry',
              'Community of like-minded, sold-out disciples',
              'Mentorship from proven Kingdom leaders',
              'Clear pathway from confusion to clarity',
              'Multiplication mindset for lasting impact',
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, x: 5 }}
                className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <div className="w-6 h-6 bg-[#7cb342] rounded-full flex items-center justify-center flex-shrink-0 mt-1 animate-scale-pulse">
                  <FontAwesomeIcon icon={faCheck} className="text-xs text-white" />
                </div>
                <p className="text-gray-300 leading-relaxed">{value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-white scroll-animate opacity-0 translate-y-20 transition-all duration-1000">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1"
              >
                <div className="inline-block px-4 py-2 bg-[#7cb342]/10 text-[#7cb342] font-semibold rounded-full mb-6 animate-pulse-strong">
                  Meet the Founder
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">
                  Jackson Macharia
                </h2>
                <p className="text-xl text-[#6b46c1] font-semibold mb-6">
                  Founder & Ministry Director
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  IDM was born from a deep conviction that the Church needs more than programs—we need disciples. Leaders who know the Word, walk in the Spirit, and multiply Kingdom impact wherever they go.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Jackson Macharia has dedicated their life to equipping the next generation of Kingdom leaders through intentional discipleship, biblical depth, and Spirit-empowered ministry.
                </p>
                <button
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 bg-[#6b46c1] text-white font-semibold rounded-lg hover:bg-[#5a3ba8] transition-all duration-300 hover:scale-105 inline-flex items-center gap-2 glow"
                >
                  Meet the Team
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="order-1 lg:order-2"
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Founder.CR2-txHZnhbPnyEfAbErfJbB1G56nlQp89.jpeg"
                    alt="Founder of IDM"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-[#6b46c1] to-[#8b5cf6] text-white scroll-animate opacity-0 translate-y-20 transition-all duration-1000">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 max-w-4xl mx-auto leading-tight"
          >
            Your growth matters. Your leadership matters.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-white/90 mb-12 max-w-2xl mx-auto"
          >
            The Kingdom needs you—equipped, grounded, and ready to lead.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button
              onClick={() => onNavigate('get-involved')}
              className="px-8 py-4 bg-white text-[#6b46c1] font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Join the Movement
            </button>
            <button
              onClick={() => onNavigate('application')}
              className="px-8 py-4 bg-[#7cb342] text-white font-bold rounded-lg hover:bg-[#689f38] transition-all duration-300 hover:scale-105 hover:shadow-2xl glow-green"
            >
              Apply Now
            </button>
            <button
              onClick={() => onNavigate('partnership')}
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-[#6b46c1] transition-all duration-300 hover:scale-105"
            >
              Partner With Us
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
