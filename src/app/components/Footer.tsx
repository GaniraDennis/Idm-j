import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faFacebook, 
  faInstagram, 
  faTwitter, 
  faYoutube, 
  faWhatsapp 
} from '@fortawesome/free-brands-svg-icons';
import { 
  faEnvelope, 
  faPhone, 
  faMapMarkerAlt,
  faHeart,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#6b46c1] rounded-full blur-3xl animate-pulse-strong"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#7cb342] rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <FontAwesomeIcon icon={faHeart} className="text-[#7cb342] text-xl animate-heartbeat" />
              <h3 className="text-xl font-bold text-[#7cb342]">Our Mission</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Equipping believers to know the Gospel deeply, understand the Kingdom of God, and lead with Christ-centered influence across East Africa and beyond.
            </p>
            <button 
              onClick={() => onNavigate('about')}
              className="mt-4 flex items-center gap-2 text-[#7cb342] hover:text-[#9ccc65] transition-all duration-300 hover:translate-x-2"
            >
              Learn More <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
            </button>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 animate-fade-in delay-200">
            <h3 className="text-xl font-bold text-[#7cb342] mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', id: 'home' },
                { name: 'About Us', id: 'about' },
                { name: 'Programs', id: 'programs' },
                { name: 'Get Involved', id: 'get-involved' },
                { name: 'Contact Us', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-300 hover:text-[#7cb342] transition-all duration-300 hover:translate-x-2 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-[#7cb342] transition-all duration-300"></span>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-4 animate-fade-in delay-400">
            <h3 className="text-xl font-bold text-[#7cb342] mb-4">Our Programs</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="hover:text-[#7cb342] transition-all duration-300 cursor-pointer hover:translate-x-2 flex items-center gap-2">
                <span className="text-[#7cb342]">•</span> 7-Month Discipleship Programme
              </li>
              <li className="hover:text-[#7cb342] transition-all duration-300 cursor-pointer hover:translate-x-2 flex items-center gap-2">
                <span className="text-[#7cb342]">•</span> Digital Discipleship Course
              </li>
              <li className="hover:text-[#7cb342] transition-all duration-300 cursor-pointer hover:translate-x-2 flex items-center gap-2">
                <span className="text-[#7cb342]">•</span> Leadership Training
              </li>
              <li className="hover:text-[#7cb342] transition-all duration-300 cursor-pointer hover:translate-x-2 flex items-center gap-2">
                <span className="text-[#7cb342]">•</span> Mentorship Programs
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 animate-fade-in delay-600">
            <h3 className="text-xl font-bold text-[#7cb342] mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300 group hover:text-white transition-colors duration-300">
                <FontAwesomeIcon icon={faEnvelope} className="w-5 h-5 text-[#7cb342] flex-shrink-0 mt-1 group-hover:animate-bounce" />
                <a href="mailto:info@idm.piranhajack.co.ke" className="hover:underline">
                  info@idm.piranhajack.co.ke
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300 group hover:text-white transition-colors duration-300">
                <FontAwesomeIcon icon={faWhatsapp} className="w-5 h-5 text-[#25D366] flex-shrink-0 mt-1 group-hover:animate-wiggle" />
                <a href="tel:+254721725753" className="hover:underline">
                  +254 721 725753
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300 group hover:text-white transition-colors duration-300">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5 text-[#0891b2] flex-shrink-0 mt-1 group-hover:animate-bounce" />
                <span>Karuna Close, Westlands<br />Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="mb-12 p-8 bg-gradient-to-r from-[#6b46c1]/20 to-[#7cb342]/20 rounded-2xl border-2 border-[#6b46c1]/30 backdrop-blur-sm animate-gradient">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="group cursor-pointer" onClick={() => onNavigate('application')}>
              <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">📝</div>
              <h4 className="font-bold text-white mb-2 group-hover:text-[#7cb342] transition-colors">Apply Now</h4>
              <p className="text-sm text-gray-400">Start your discipleship journey</p>
            </div>
            <div className="group cursor-pointer" onClick={() => onNavigate('partnership')}>
              <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">💝</div>
              <h4 className="font-bold text-white mb-2 group-hover:text-[#7cb342] transition-colors">Partner With Us</h4>
              <p className="text-sm text-gray-400">Support Kingdom work</p>
            </div>
            <div className="group cursor-pointer" onClick={() => onNavigate('prayer')}>
              <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">🙏</div>
              <h4 className="font-bold text-white mb-2 group-hover:text-[#7cb342] transition-colors">Prayer Request</h4>
              <p className="text-sm text-gray-400">We're praying for you</p>
            </div>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center gap-6 mb-12 pb-12 border-b border-gray-800">
          {[
            { icon: faFacebook, label: 'Facebook', color: '#1877F2' },
            { icon: faInstagram, label: 'Instagram', color: '#E4405F' },
            { icon: faTwitter, label: 'Twitter', color: '#1DA1F2' },
            { icon: faYoutube, label: 'YouTube', color: '#FF0000' },
            { icon: faWhatsapp, label: 'WhatsApp', color: '#25D366' },
          ].map(({ icon, label, color }) => (
            <button
              key={label}
              className="w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#7cb342] transition-all duration-300 hover:scale-125 hover:shadow-2xl hover:rotate-12 group relative"
              aria-label={label}
              style={{ 
                boxShadow: '0 0 0 0 rgba(124, 179, 66, 0.5)',
                animation: 'pulse-ring 2s infinite'
              }}
            >
              <FontAwesomeIcon icon={icon} className="w-6 h-6 text-white group-hover:animate-bounce" />
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                {label}
              </span>
            </button>
          ))}
        </div>

        {/* Scripture Anchor */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="max-w-2xl mx-auto p-6 bg-gradient-to-r from-[#6b46c1]/10 to-[#7cb342]/10 rounded-xl border border-[#6b46c1]/20">
            <p className="text-gray-300 italic text-lg mb-3 animate-pulse-strong">
              "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you."
            </p>
            <p className="text-[#7cb342] font-bold text-xl">— Matthew 28:19-20</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <span>Made with</span>
            <FontAwesomeIcon icon={faHeart} className="text-[#7cb342] animate-heartbeat" />
            <span>for the Kingdom</span>
          </div>
          <p className="text-gray-500 text-sm">
            © {currentYear} Intentional Discipleship Movement (IDM). All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Empowering disciples • Building leaders • Transforming nations
          </p>
        </div>
      </div>

      {/* Pulse Ring Animation */}
      <style>{`
        @keyframes pulse-ring {
          0% {
            box-shadow: 0 0 0 0 rgba(124, 179, 66, 0.5);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(124, 179, 66, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(124, 179, 66, 0);
          }
        }
      `}</style>
    </footer>
  );
}
