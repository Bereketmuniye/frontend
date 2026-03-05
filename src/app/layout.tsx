import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Ethiopian Healing',
  description: 'Preserving and sharing Ethiopia\'s ancient healing traditions with the world.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans min-h-screen flex flex-col pt-20">

        {/* Navigation - Fixed */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#17452E]/95 backdrop-blur-md text-white transition-all duration-300">
          <div className="max-w-[1400px] mx-auto px-8 h-20 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="text-brand-accent">
                {/* Leaf Icon exact match layout */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C12 22 20 18 20 12V6L12 2L4 6V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 12L16 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-serif text-xl font-medium tracking-wide">Ethiopian Healing</span>
            </div>

            {/* Links */}
            <Navigation />

            {/* Mobile menu button (hidden on desktop) */}
            <button className="lg:hidden text-white/80 hover:text-white">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-brand-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                  <span className="font-serif text-2xl tracking-wide">Ethiopian Healing</span>
                </div>
                <p className="text-white/70 max-w-sm leading-relaxed mb-6">
                  Preserving and sharing Ethiopia's ancient healing traditions with the world.
                </p>
                <div className="flex gap-4">
                  {/* Social Icons (Circles) */}
                  {['YouTube', 'Facebook', 'Instagram', 'Telegram', 'TikTok'].map((social) => (
                    <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark transition-colors group relative">
                      <span className="text-xs font-bold leading-none">{social.substring(0, 2).toUpperCase()}</span>
                      {/* Tooltip */}
                      <span className="absolute -top-8 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {social}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-serif text-xl mb-6 text-brand-accent">Explore</h4>
                <ul className="space-y-4 text-white/80">
                  <li><a href="#plants" className="hover:text-white transition-colors">Medicinal Plants</a></li>
                  <li><a href="#education" className="hover:text-white transition-colors">Health Education</a></li>
                  <li><a href="#videos" className="hover:text-white transition-colors">Video Lessons</a></li>
                  <li><a href="#store" className="hover:text-white transition-colors">Book Store</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-serif text-xl mb-6 text-brand-accent">Information</h4>
                <ul className="space-y-4 text-white/80">
                  <li><a href="#about" className="hover:text-white transition-colors">About the Expert</a></li>
                  <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                  <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-white/20 text-center text-white/50 text-sm">
              <p>&copy; {new Date().getFullYear()} Ethiopian Healing. All rights reserved.</p>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
