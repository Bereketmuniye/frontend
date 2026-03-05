import Image from 'next/image';

export default function AboutPage() {
    return (
        <section className="pt-16 py-20 bg-secondary">
            {/* About the Expert */}
            <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className="w-64 md:w-80 flex-shrink-0">
                    <Image
                        src="/assets/expert-portrait.jpg"
                        alt="Traditional medicine expert"
                        width={400}
                        height={500}
                        className="rounded-2xl shadow-lg object-cover"
                    />
                </div>
                <div>
                    <span className="text-brand-secondary font-semibold tracking-widest uppercase text-sm">
                        About the Expert
                    </span>
                    <h1 className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-4 text-brand-primary">
                        Preserving Ancient Healing Wisdom
                    </h1>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        With over 30 years of experience in Ethiopian traditional medicine, our expert has dedicated his life to
                        preserving and sharing the ancient healing traditions of Ethiopia.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        His mission is to bring this invaluable knowledge to the world, empowering communities with natural, holistic
                        remedies rooted in centuries‑old wisdom.
                    </p>
                </div>
            </div>

            {/* Credentials */}
            <div className="py-20 bg-background">
                <div className="max-w-5xl mx-auto px-6 text-center mb-12">
                    <span className="inline-block text-sm font-semibold tracking-widest uppercase mb-3 text-brand-secondary">
                        Credentials
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-brand-primary">
                        Expertise &amp; Recognition
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    {/* Academic Training */}
                    <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                        <h3 className="font-medium text-brand-primary mb-2">Academic Training</h3>
                        <p className="text-gray-600 text-sm">B.Sc. in Herbal Medicine, Addis Ababa University</p>
                    </div>
                    {/* Traditional Apprenticeship */}
                    <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                        <h3 className="font-medium text-brand-primary mb-2">Traditional Apprenticeship</h3>
                        <p className="text-gray-600 text-sm">Mentored by renowned healers in the highlands</p>
                    </div>
                    {/* Published Author */}
                    <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                        <h3 className="font-medium text-brand-primary mb-2">Published Author</h3>
                        <p className="text-gray-600 text-sm">"Ethiopian Healing Practices" (2020)</p>
                    </div>
                    {/* International Recognition */}
                    <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                        <h3 className="font-medium text-brand-primary mb-2">International Recognition</h3>
                        <p className="text-gray-600 text-sm">Speaker at Global Herbal Conference 2022</p>
                    </div>
                </div>
            </div>

            {/* Journey Timeline */}
            <div className="py-20 bg-brand-primary/5">
                <div className="max-w-5xl mx-auto px-6 text-center mb-12">
                    <span className="inline-block text-sm font-semibold tracking-widest uppercase mb-3 text-brand-secondary">
                        Journey
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-brand-primary">
                        A Lifetime of Healing
                    </h2>
                </div>
                <div className="max-w-3xl mx-auto space-y-0">
                    {/* Timeline Item 1 */}
                    <div className="flex gap-6">
                        <div className="text-brand-accent font-serif font-bold text-lg w-20 flex-shrink-0 text-right pt-0.5">
                            1994
                        </div>
                        <div className="flex-1 pb-12 border-l-2 border-brand-accent/20 pl-8 relative">
                            <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-brand-accent rounded-full"></div>
                            <h3 className="font-bold text-brand-primary text-xl mb-2">Traditional Apprenticeship</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Began studying traditional medicine under master healers in rural Ethiopia, learning ancestral herb preparation and healing rituals.
                            </p>
                        </div>
                    </div>

                    {/* Timeline Item 2 */}
                    <div className="flex gap-6">
                        <div className="text-brand-accent font-serif font-bold text-lg w-20 flex-shrink-0 text-right pt-0.5">
                            2005
                        </div>
                        <div className="flex-1 pb-12 border-l-2 border-brand-accent/20 pl-8 relative">
                            <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-brand-accent rounded-full"></div>
                            <h3 className="font-bold text-brand-primary text-xl mb-2">Academic Excellence</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Completed formal research studies, bridging the gap between ancestral wisdom and modern botanical sciences.
                            </p>
                        </div>
                    </div>

                    {/* Timeline Item 3 */}
                    <div className="flex gap-6">
                        <div className="text-brand-accent font-serif font-bold text-lg w-20 flex-shrink-0 text-right pt-0.5">
                            2015
                        </div>
                        <div className="flex-1 pb-12 border-l-2 border-brand-accent/20 pl-8 relative">
                            <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-brand-accent rounded-full"></div>
                            <h3 className="font-bold text-brand-primary text-xl mb-2">Published Legacy</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Authored first major work documenting the medicinal properties of over 100 Ethiopian highland plants.
                            </p>
                        </div>
                    </div>

                    {/* Timeline Item 4 */}
                    <div className="flex gap-6">
                        <div className="text-brand-accent font-serif font-bold text-lg w-20 flex-shrink-0 text-right pt-0.5">
                            2024
                        </div>
                        <div className="flex-1 border-l-2 border-transparent pl-8 relative">
                            <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-brand-accent rounded-full shadow-[0_0_15px_rgba(230,162,26,0.5)]"></div>
                            <h3 className="font-bold text-brand-primary text-xl mb-2">Global Vision</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Launching the digital platform to bring Ethiopian healing heritage to the international community.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
