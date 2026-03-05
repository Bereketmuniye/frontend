export default function Home() {
  return (
    <div className="w-full">

      {/* 1. Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[700px] flex items-center px-6 mt-[-80px] pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#17452E]/95 to-[#17452E]/40 z-10"></div>

        {/* Color emitting (glow) effects */}
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-brand-accent/20 rounded-full mix-blend-screen filter blur-[120px] z-10 pointer-events-none animate-pulse opacity-60"></div>
        <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-brand-primary/40 rounded-full mix-blend-multiply filter blur-[150px] z-10 pointer-events-none"></div>

        <img
          src="https://ethio-herbal-wisdom.lovable.app/assets/hero-medicine-Bw7SFqHJ.jpg"
          alt="Traditional herbs"
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />

        <div className="relative z-20 max-w-[1400px] mx-auto px-8 w-full flex flex-col items-start text-left">
          <div className="max-w-[700px]">
            <span className="text-brand-accent uppercase tracking-widest text-sm font-bold mb-4 block flex items-center gap-2">
              ANCIENT WISDOM, MODERN HEALING
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-[1.1] font-medium tracking-tight">
              Discover Ethiopia's
              <br />
              <span className="text-brand-accent">Healing Heritage</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed font-light">
              Explore centuries of traditional healing knowledge — medicinal plants, natural remedies, and ancestral wisdom from the Ethiopian highlands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-accent text-brand-dark px-6 py-3.5 rounded-lg font-bold text-[15px] hover:bg-yellow-500 transition-colors flex items-center justify-center gap-2 w-max">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Explore Plants
              </button>
              <button className="bg-transparent text-white border border-white/40 px-6 py-3.5 rounded-lg font-medium text-[15px] hover:bg-white/10 hover:border-white transition-colors flex items-center justify-center gap-2 w-max">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                Browse Books
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statistics Bar */}
      <section className="bg-brand-primary text-center py-12 border-b border-brand-accent/20 border-t border-brand-primary">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {[
            { num: '200+', label: 'Medicinal Plants' },
            { num: '30+', label: 'Years Experience' },
            { num: '3', label: 'Published Books' },
            { num: '50K+', label: 'People Reached' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-4xl md:text-5xl font-serif text-brand-accent mb-2">{stat.num}</p>
              <p className="text-white/80 text-sm font-medium tracking-wide uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Plants Grid */}
      <section id="plants" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-secondary font-bold tracking-[0.2em] text-sm uppercase mb-4 block">Medicinal Plants</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-primary mb-4">Featured Ethiopian Plants</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg pt-4">Discover the powerful healing plants used in Ethiopian traditional medicine for centuries.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: 'Moringa', amh: 'ሽፈራው (Shiferaw)', sc: 'Moringa oleifera', type: 'Nutritional', img: 'https://ethio-herbal-wisdom.lovable.app/assets/plant-moringa-xvXcp3Cw.jpg' },
            { name: 'Koseret', amh: 'ኮሰረት', sc: 'Lippia adoensis', type: 'Culinary & Medicinal', img: 'https://ethio-herbal-wisdom.lovable.app/assets/plant-koseret-DxRjzyCs.jpg' },
            { name: 'Gesho', amh: 'ገሾ', sc: 'Rhamnus prinoides', type: 'Brewing & Medicinal', img: 'https://ethio-herbal-wisdom.lovable.app/assets/plant-gesho-DR_vf8TM.jpg' },
            { name: 'Damakese (Fenugreek)', amh: 'ዳማከሴ / አብሽ', sc: 'Trigonella foenum-graecum', type: 'Medicinal', img: 'https://ethio-herbal-wisdom.lovable.app/assets/plant-damakese-C7m1iVx6.jpg' },
          ].map((plant, i) => (
            <div key={i} className="lovable-card group bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="h-56 overflow-hidden relative">
                <img src={plant.img} alt={plant.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-brand-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  {plant.type}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif text-brand-primary mb-2">{plant.name}</h3>
                <p className="text-gray-500 italic text-sm mb-1">{plant.sc}</p>
                <p className="text-brand-secondary font-bold text-sm mb-6">{plant.amh}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-white border-2 border-brand-primary text-brand-primary px-8 py-3 rounded-full font-bold hover:bg-brand-primary hover:text-white transition-colors">
            View All Plants
          </button>
        </div>
      </section>

      {/* 4. Why Traditional Medicine */}
      <section className="bg-brand-primary/5 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-brand-secondary font-bold tracking-[0.2em] text-sm uppercase mb-4 block">WHY TRADITIONAL MEDICINE</span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-primary mb-6">Rooted in Centuries of Wisdom</h2>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              Ethiopian traditional medicine is recognized by the WHO and practiced by over 80% of Ethiopians.
            </p>
            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-primary mb-2">Natural & Holistic</h4>
                  <p className="text-gray-600">Using plants and natural remedies that work with the body's own healing mechanisms.</p>
                </div>
              </div>
              {/* Feature 2 */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-primary mb-2">Time-Tested Safety</h4>
                  <p className="text-gray-600">Thousands of years of empirical knowledge and observation guide safe practices.</p>
                </div>
              </div>
              {/* Feature 3 */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-primary mb-2">Scientifically Validated</h4>
                  <p className="text-gray-600">Modern research increasingly confirms the efficacy of traditional Ethiopian remedies.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Decorative background shape */}
            <div className="absolute inset-0 bg-brand-primary/10 rounded-[40px] transform rotate-3 scale-105"></div>
            <img src="/assets/traditional-medicine.png" alt="Preparation of Ethiopian traditional medicine" className="relative rounded-[30px] shadow-2xl z-10 w-full object-cover aspect-[4/5]" />
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 items-center gap-4 border border-gray-100 hidden md:flex">
              <div className="w-12 h-12 bg-brand-accent/20 rounded-full flex items-center justify-center text-brand-secondary font-bold text-xl">W</div>
              <div>
                <p className="font-bold text-brand-primary">WHO Recognized</p>
                <p className="text-sm text-gray-500">Traditional Medicine</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Blog / Education */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-brand-secondary font-bold tracking-[0.2em] text-sm uppercase mb-4 block">BLOG & EDUCATION</span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-primary mb-2">Latest Articles</h2>
            <p className="text-gray-600 max-w-2xl text-lg pt-4">Stay informed with our latest posts on Ethiopian traditional healing.</p>
          </div>
          <button className="bg-white border-2 border-brand-primary text-brand-primary px-8 py-3 rounded-full font-bold hover:bg-brand-primary hover:text-white transition-colors shrink-0">
            Read All Articles
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Article 1 */}
          <div className="group cursor-pointer">
            <div className="rounded-2xl overflow-hidden mb-6 h-64 shadow-md group-hover:shadow-xl transition-shadow">
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" alt="Article 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex gap-4 text-sm text-brand-secondary font-bold uppercase tracking-wider mb-3">
              <span>EDUCATION</span>
              <span className="text-gray-400 font-normal">2026-02-15 · 8 MIN READ</span>
            </div>
            <h3 className="text-2xl font-bold text-brand-primary mb-3 group-hover:text-brand-accent transition-colors">Understanding Ethiopian Traditional Medicine: A Comprehensive Overview</h3>
            <p className="text-gray-600 leading-relaxed font-light">Ethiopian traditional medicine has been practiced for thousands of years, combining herbal remedies, spiritual healing, and bone-setting techniques passed down through generations.</p>
          </div>
          {/* Article 2 */}
          <div className="group cursor-pointer">
            <div className="rounded-2xl overflow-hidden mb-6 h-64 shadow-md group-hover:shadow-xl transition-shadow">
              <img src="https://images.unsplash.com/photo-1596431952093-f1df499c75cf?auto=format&fit=crop&q=80&w=800" alt="Article 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[30%]" />
            </div>
            <div className="flex gap-4 text-sm text-brand-secondary font-bold uppercase tracking-wider mb-3">
              <span>PLANTS</span>
              <span className="text-gray-400 font-normal">2026-02-08 · 6 MIN READ</span>
            </div>
            <h3 className="text-2xl font-bold text-brand-primary mb-3 group-hover:text-brand-accent transition-colors">The Miracle Tree: Why Ethiopian Moringa is Different</h3>
            <p className="text-gray-600 leading-relaxed font-light">Ethiopian moringa, grown in the unique highland climate, contains higher concentrations of beneficial compounds than varieties found elsewhere. Learn about its exceptional nutritional profile.</p>
          </div>
        </div>
      </section>

      {/* 6. Featured Book Section */}
      <section className="bg-brand-primary py-24 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 text-center md:text-left">
            <span className="text-brand-accent font-bold tracking-[0.2em] text-sm uppercase mb-6 block">FEATURED BOOK</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
              Healing Roots: Ethiopian Medicinal Plants Guide
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl leading-relaxed mx-auto md:mx-0 font-light">
              A comprehensive guide to over 200 Ethiopian medicinal plants, their traditional uses, preparation methods, and modern scientific validation. This essential reference bridges ancestral wisdom with contemporary health practices.
            </p>

            <div className="flex items-center justify-center md:justify-start gap-8 mb-10 text-white">
              <div className="text-center">
                <p className="text-2xl font-serif font-bold text-brand-accent">340</p>
                <p className="text-sm font-light uppercase tracking-widest text-white/70">Pages</p>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="text-center">
                <p className="text-2xl font-serif font-bold text-brand-accent">EN/AM</p>
                <p className="text-sm font-light uppercase tracking-widest text-white/70">Language</p>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="text-center">
                <p className="text-2xl font-serif font-bold text-brand-accent">Both</p>
                <p className="text-sm font-light uppercase tracking-widest text-white/70">Print/Digital</p>
              </div>
            </div>

            <button className="bg-brand-accent text-brand-dark px-10 py-5 rounded-full font-bold shadow-2xl hover:bg-yellow-500 transition-colors inline-block text-lg">
              Get Your Copy — $29.99
            </button>
          </div>

          <div className="flex-1 w-full max-w-md mt-10 md:mt-0">
            <div className="relative shadow-2xl rounded-xl overflow-hidden">
              <img src="https://ethio-herbal-wisdom.lovable.app/assets/book-cover-3tdMmLyW.jpg" alt="Healing Roots Book Cover" className="w-full h-auto object-contain drop-shadow-2xl hover:scale-[1.02] transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Video Lessons */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center">
        <span className="text-brand-secondary font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIDEO LESSONS</span>
        <h2 className="text-4xl md:text-5xl font-serif text-brand-primary mb-6">Learn Through Video</h2>
        <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
          Watch detailed explanations about traditional healing practices, plant identification, and preparation methods.
        </p>
        <button className="bg-brand-secondary text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-orange-800 transition-colors inline-block">
          Watch Videos
        </button>
      </section>

      {/* 8. Newsletter Subscription */}
      <section className="py-20 bg-brand-light border-y border-[#E8DFC8]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-serif text-brand-primary mb-4">Stay Connected</h3>
          <p className="text-brand-primary/70 mb-10 text-lg font-light">Subscribe for the latest articles, plant discoveries, and healing insights.</p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto bg-white p-2 rounded-full shadow-sm border border-[#E8DFC8]">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 rounded-full focus:outline-none text-brand-primary bg-transparent"
            />
            <button className="bg-brand-accent text-brand-dark px-10 py-4 rounded-full font-bold shadow-md hover:bg-yellow-500 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
