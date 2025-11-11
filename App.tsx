
import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { 
    AppStoreIcon, GooglePlayIcon, CourseIcon, WeatherIcon, 
    AnalysisIcon, CompeteIcon, StarIcon, ChevronDownIcon, TwitterIcon 
} from './components/Icons';

// --- HOOK for scroll animations ---
// FIX: The `triggerOnce` property is not a valid `IntersectionObserverInit` property.
// A custom interface is created and the hook is updated to correctly handle this option,
// which also improves performance by unobserving the element once it's visible.
interface UseOnScreenOptions extends IntersectionObserverInit {
    triggerOnce?: boolean;
}

const useOnScreen = <T extends Element>(options: UseOnScreenOptions): [React.RefObject<T>, boolean] => {
    const ref = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const { triggerOnce, ...observerOptions } = options;
        const currentRef = ref.current;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                if (triggerOnce && currentRef) {
                    observer.unobserve(currentRef);
                }
            }
        }, observerOptions);
        
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, options]);

    return [ref, isVisible];
};

// --- ANIMATION WRAPPER COMPONENT ---
interface AnimatedWrapperProps {
  children: ReactNode;
  delay?: string;
  className?: string;
}
const AnimatedWrapper: React.FC<AnimatedWrapperProps> = ({ children, delay = 'delay-0', className='' }) => {
    const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.1, triggerOnce: true });
    
    return (
        <div ref={ref} className={`${className} transition-all duration-1000 ease-in-out ${delay} ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
            {children}
        </div>
    );
};


// --- HEADER COMPONENT ---
const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="text-2xl font-bold text-slate-800">
                    Best<span className="text-emerald-500">Shot</span>
                </a>
                <nav className="hidden md:flex items-center space-x-8">
                    <a href="#features" className="text-slate-600 hover:text-emerald-500 transition-colors">Features</a>
                    <a href="#showcase" className="text-slate-600 hover:text-emerald-500 transition-colors">Showcase</a>
                    <a href="#faq" className="text-slate-600 hover:text-emerald-500 transition-colors">FAQ</a>
                </nav>
                <a href="#download" className="bg-emerald-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-emerald-600 transform transition-all hover:scale-105 shadow-sm hover:shadow-md">
                    Get The App
                </a>
            </div>
        </header>
    );
};

// --- HERO SECTION ---
const Hero: React.FC = () => (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/golf.png')] opacity-5"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
            <AnimatedWrapper>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-800 leading-tight">
                    Master Your Swing.
                    <br />
                    <span className="text-emerald-500 text-glow">Anytime, Anywhere.</span>
                </h1>
            </AnimatedWrapper>
            <AnimatedWrapper delay="delay-200">
                <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-600">
                    Best Shot brings a photorealistic golf simulator to your pocket. Practice with real-world physics, dynamic weather, and perfect your game.
                </p>
            </AnimatedWrapper>
            <AnimatedWrapper delay="delay-300">
                <div className="mt-10 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <a href="#" className="flex items-center justify-center bg-slate-800 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-900 transform transition-all hover:scale-105 shadow-lg">
                        <AppStoreIcon className="w-7 h-7 mr-3" />
                        Download on App Store
                    </a>
                    <a href="#" className="flex items-center justify-center bg-white text-slate-800 px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-100 transform transition-all hover:scale-105 shadow-lg border border-slate-200">
                        <GooglePlayIcon className="w-6 h-6 mr-3" />
                        Get it on Google Play
                    </a>
                </div>
            </AnimatedWrapper>
        </div>
        <div className="relative mt-12 lg:mt-20 flex justify-center">
            <div className="w-[250px] h-[500px] md:w-[300px] md:h-[600px] animate-gentle-float">
                <img src="https://picsum.photos/id/101/400/800" alt="App Screenshot" className="rounded-[40px] shadow-2xl ring-8 ring-slate-200/50" />
            </div>
        </div>
    </section>
);

// --- FEATURES SECTION ---
const featureData = [
    { icon: <CourseIcon className="w-10 h-10 text-emerald-500" />, title: "Realistic 3D Courses", description: "Play on stunning, meticulously designed courses from around the world." },
    { icon: <WeatherIcon className="w-10 h-10 text-emerald-500" />, title: "Dynamic Weather Engine", description: "Adapt your strategy to changing wind, rain, and atmospheric conditions." },
    { icon: <AnalysisIcon className="w-10 h-10 text-emerald-500" />, title: "Advanced Swing Analysis", description: "Get instant feedback on your swing path, club speed, and ball trajectory." },
    { icon: <CompeteIcon className="w-10 h-10 text-emerald-500" />, title: "Compete With Friends", description: "Challenge your friends to a round or compete in global online tournaments." },
];
const Features: React.FC = () => (
    <section id="features" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-6">
            <AnimatedWrapper className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">The Ultimate Practice Tool</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">Everything you need to take your golf game to the next level.</p>
            </AnimatedWrapper>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {featureData.map((feature, index) => (
                    <AnimatedWrapper key={feature.title} delay={`delay-${index * 100}`}>
                        <div className="text-center p-8 bg-slate-50 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                            <div className="flex items-center justify-center h-20 w-20 mx-auto bg-emerald-100 rounded-full">
                                {feature.icon}
                            </div>
                            <h3 className="mt-6 text-xl font-bold text-slate-800">{feature.title}</h3>
                            <p className="mt-2 text-slate-500">{feature.description}</p>
                        </div>
                    </AnimatedWrapper>
                ))}
            </div>
        </div>
    </section>
);

// --- VIDEO SECTION ---
const VideoSection: React.FC = () => (
    <section className="py-20 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-6">
            <AnimatedWrapper className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">See Best Shot in Action</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">Watch how our hyper-realistic simulation can transform your practice sessions.</p>
            </AnimatedWrapper>
            <AnimatedWrapper delay="delay-200" className="mt-12 max-w-4xl mx-auto">
                <div className="relative pb-[56.25%] h-0 rounded-2xl overflow-hidden shadow-2xl">
                    <iframe 
                        className="absolute top-0 left-0 w-full h-full"
                        src="https://www.youtube.com/embed/9dyq9Ghazhg" 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
            </AnimatedWrapper>
        </div>
    </section>
);

// --- SHOWCASE SECTION ---
const Showcase: React.FC = () => (
    <section id="showcase" className="py-20 lg:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
            <AnimatedWrapper className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">A Glimpse Inside the App</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">Explore the clean, intuitive interface designed for golfers, by golfers.</p>
            </AnimatedWrapper>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                <AnimatedWrapper className="row-span-2 col-span-2 md:col-span-2">
                     <img src="https://picsum.photos/id/102/600/1200" alt="Showcase 1" className="rounded-2xl shadow-lg w-full h-full object-cover"/>
                </AnimatedWrapper>
                <AnimatedWrapper delay="delay-100">
                     <img src="https://picsum.photos/id/103/600/600" alt="Showcase 2" className="rounded-2xl shadow-lg w-full h-full object-cover"/>
                </AnimatedWrapper>
                 <AnimatedWrapper delay="delay-200">
                     <img src="https://picsum.photos/id/104/600/600" alt="Showcase 3" className="rounded-2xl shadow-lg w-full h-full object-cover"/>
                </AnimatedWrapper>
                 <AnimatedWrapper delay="delay-300">
                     <img src="https://picsum.photos/id/106/600/600" alt="Showcase 4" className="rounded-2xl shadow-lg w-full h-full object-cover"/>
                </AnimatedWrapper>
                <AnimatedWrapper delay="delay-400">
                     <img src="https://picsum.photos/id/108/600/600" alt="Showcase 5" className="rounded-2xl shadow-lg w-full h-full object-cover"/>
                </AnimatedWrapper>
            </div>
        </div>
    </section>
);

// --- TESTIMONIALS SECTION ---
const testimonialData = [
    { name: "Alex Johnson", title: "PGA Tour Pro", quote: "Best Shot has become an indispensable part of my training routine. The realism is uncanny, and it helps me stay sharp on the road.", stars: 5, avatar: "https://picsum.photos/id/237/100/100" },
    { name: "Samantha Lee", title: "Weekend Golfer", quote: "I've shaved 5 strokes off my handicap in two months! Being able to practice anytime has been a game-changer for my consistency.", stars: 5, avatar: "https://picsum.photos/id/238/100/100" },
    { name: "Michael Chen", title: "Golf Enthusiast", quote: "The community features are fantastic. Competing with friends and players globally adds a whole new level of fun and motivation.", stars: 5, avatar: "https://picsum.photos/id/239/100/100" },
];
const Testimonials: React.FC = () => (
    <section className="py-20 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-6">
            <AnimatedWrapper className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Loved by Golfers Worldwide</h2>
            </AnimatedWrapper>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonialData.map((testimonial, index) => (
                    <AnimatedWrapper key={testimonial.name} delay={`delay-${index * 100}`}>
                        <div className="bg-white p-8 rounded-2xl shadow-lg h-full flex flex-col">
                            <div className="flex items-center text-yellow-400">
                                {Array(testimonial.stars).fill(0).map((_, i) => <StarIcon key={i} />)}
                            </div>
                            <p className="mt-4 text-slate-600 flex-grow">"{testimonial.quote}"</p>
                            <div className="mt-6 flex items-center">
                                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full"/>
                                <div className="ml-4">
                                    <p className="font-bold text-slate-800">{testimonial.name}</p>
                                    <p className="text-sm text-slate-500">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedWrapper>
                ))}
            </div>
        </div>
    </section>
);

// --- FAQ SECTION ---
const faqData = [
    { q: "Is Best Shot available on both iOS and Android?", a: "Yes! Best Shot is available for download on both the Apple App Store and the Google Play Store." },
    { q: "Do I need an internet connection to play?", a: "An internet connection is required for online tournaments and to download new courses. However, you can play on your downloaded courses in offline practice mode." },
    { q: "How much does the app cost?", a: "The app is free to download and includes several free courses. A premium subscription is available to unlock all courses, advanced analytics, and exclusive content." },
    { q: "Can I use my own swing tracking hardware?", a: "We are actively working on integrations with popular swing tracking devices. Stay tuned for future updates!" },
];
interface FAQItemProps {
    item: { q: string, a: string };
    isOpen: boolean;
    onClick: () => void;
}
const FAQItem: React.FC<FAQItemProps> = ({ item, isOpen, onClick }) => (
    <div className="border-b border-slate-200 py-6">
        <button onClick={onClick} className="w-full flex justify-between items-center text-left">
            <span className="text-lg font-semibold text-slate-800">{item.q}</span>
            <ChevronDownIcon className={`w-6 h-6 text-emerald-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="overflow-hidden">
                <p className="pt-4 text-slate-600">{item.a}</p>
            </div>
        </div>
    </div>
);

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 lg:py-32 bg-white">
            <div className="container mx-auto px-6 max-w-3xl">
                <AnimatedWrapper className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Frequently Asked Questions</h2>
                </AnimatedWrapper>
                <div className="mt-12">
                    {faqData.map((item, index) => (
                        <AnimatedWrapper key={index}>
                           <FAQItem item={item} isOpen={openIndex === index} onClick={() => handleClick(index)} />
                        </AnimatedWrapper>
                    ))}
                </div>
            </div>
        </section>
    );
};


// --- CTA SECTION ---
const CTASection: React.FC = () => (
    <section id="download" className="py-20 lg:py-32 bg-slate-800">
        <div className="container mx-auto px-6 text-center">
             <AnimatedWrapper>
                <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">Ready to Perfect
                <br/>
                <span className="text-emerald-400">Your Game?</span>
                </h2>
                <p className="mt-6 max-w-xl mx-auto text-lg text-slate-300">Download Best Shot today and start your journey to becoming a better golfer. The course is waiting.</p>
             </AnimatedWrapper>
              <AnimatedWrapper delay="delay-200">
                <div className="mt-10 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                     <a href="#" className="flex items-center justify-center bg-white text-slate-800 px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-100 transform transition-all hover:scale-105 shadow-lg">
                        <AppStoreIcon className="w-7 h-7 mr-3" />
                        Download on App Store
                    </a>
                    <a href="#" className="flex items-center justify-center bg-emerald-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-600 transform transition-all hover:scale-105 shadow-lg">
                        <GooglePlayIcon className="w-6 h-6 mr-3" />
                        Get it on Google Play
                    </a>
                </div>
            </AnimatedWrapper>
        </div>
    </section>
);

// --- FOOTER COMPONENT ---
const Footer: React.FC = () => (
    <footer className="py-12 bg-slate-50">
        <div className="container mx-auto px-6 text-center text-slate-500">
            <div className="flex justify-center space-x-6 mb-6">
                <a href="#" className="hover:text-emerald-500 transition-colors"><TwitterIcon /></a>
                {/* Add more social icons here */}
            </div>
            <p>&copy; {new Date().getFullYear()} Best Shot. All Rights Reserved.</p>
            <p className="text-sm mt-2">
                <a href="#" className="hover:text-emerald-500">Privacy Policy</a> | <a href="#" className="hover:text-emerald-500">Terms of Service</a>
            </p>
        </div>
    </footer>
);

// --- MAIN APP COMPONENT ---
function App() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <VideoSection />
        <Showcase />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
