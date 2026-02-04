import { useState, useEffect } from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Programs', id: 'programs' },
    { name: 'Get Involved', id: 'get-involved' },
    { name: 'Contact Us', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-white py-5'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IDM_Logo_Wide-removebg-preview-LD8sJJbmME19CFAnynGxUKcye5hVYl.png"
              alt="IDM Logo"
              className={`transition-all duration-500 ${
                isScrolled ? 'h-12' : 'h-16'
              } group-hover:scale-105`}
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`relative font-medium transition-all duration-300 hover:text-[#6b46c1] ${
                  currentPage === item.id ? 'text-[#6b46c1]' : 'text-gray-700'
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-[#6b46c1] transition-all duration-300 ${
                    currentPage === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                ></span>
              </button>
            ))}
          </nav>

          {/* CTA Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => onNavigate('get-involved')}
              className="px-6 py-3 bg-[#7cb342] text-white font-semibold rounded-lg hover:bg-[#689f38] transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Join the Movement
            </button>
            <button
              onClick={() => onNavigate('programs')}
              className="px-6 py-3 border-2 border-[#6b46c1] text-[#6b46c1] font-semibold rounded-lg hover:bg-[#6b46c1] hover:text-white transition-all duration-300 hover:scale-105"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span
              className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-6' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-4 pb-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left font-medium py-2 transition-all duration-300 hover:text-[#6b46c1] hover:translate-x-2 ${
                  currentPage === item.id ? 'text-[#6b46c1]' : 'text-gray-700'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('get-involved');
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-[#7cb342] text-white font-semibold rounded-lg hover:bg-[#689f38] transition-all duration-300 mt-4"
            >
              Join the Movement
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
