import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence,
} from "framer-motion";

// Animate content in view
const AnimateInView = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

// Typing Effect Component (one-time typing without loop)
const TypingEffect = ({ text, className }) => {
  const [displayText, setDisplayText] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let index = 0;
    const typingSpeed = 50; // ms per character

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, typingSpeed);

    // Cursor blink
    const cursorInterval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(interval);
      clearInterval(cursorInterval);
    };
  }, [text]);

  return (
    <div className={className}>
      <span>{displayText}</span>
      <span style={{ opacity: cursorVisible ? 1 : 0 }}>
        |
      </span>
    </div>
  );
};

// Section wrapper with subtle 3D parallax depth
const Section3D = ({ children }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const translateZ = useTransform(scrollYProgress, [0, 1], [-300, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [8, -8]);

  return (
    <motion.div
      ref={ref}
      style={{ translateZ, rotateX }}
      className="relative pointer-events-none perspective-[1200px]"
    >
      <div className="pointer-events-auto">{children}</div>
    </motion.div>
  );
};

// Floating 3D Card Component
const Floating3DCard = ({ children, className }) => (
  <motion.div
    className={className}
    animate={{
      y: [0, -20, 0],
      rotateY: [0, 10, 0],
      rotateX: [0, -5, 0],
    }}
    transition={{
      y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      rotateY: { duration: 6, repeat: Infinity, ease: "easeInOut" },
      rotateX: { duration: 5, repeat: Infinity, ease: "easeInOut" },
    }}
    whileHover={{ scale: 1.02, rotateY: 0, rotateX: 0, y: -10 }}
    style={{ perspective: "1000px" }}
  >
    {children}
  </motion.div>
);

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  const services = [
    {
      icon: "🌐",
      title: "3D Web Development",
      description:
        "Build futuristic, immersive 3D websites with smooth interactions and depth.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    },
    {
      icon: "🤖",
      title: "AI Integration",
      description:
        "Integrate AI agents that personalize user journeys and automate experiences.",
      image:
        "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=800&q=80",
    },
    {
      icon: "✨",
      title: "Interactive Design",
      description:
        "Design intuitive interfaces blending beauty, function, and engagement.",
      image:
        "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?w=800&q=80",
    },
  ];

  const heroTitlePart1 = "Crafting the Future of ";
  const heroTitlePart2 = "Diigital Interaction";
  const heroDescription = "Wee craft intelligent, immersive 3D websites and AI-powered experiences that redeffine engagement.";

  const professionalText = "We specialize in transforming ideas into reality by combining advanced 3D web development, AI-driven integration, and interactive design, enabling businesses to create immersive digital platforms that captivate audiences, personalize user experiences, automate complex processes, and deliver innovative solutions that stand out in the modern digital landscape.";

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <AnimatedPage>
      {/* Hero Section */}
      <div className="relative w-full h-screen overflow-hidden">
        {/* Cycling Background Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url(${services[currentIndex].image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
        </AnimatePresence>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-[#344e41]/70 z-5" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 h-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl font-extrabold leading-tight md:text-7xl text-[#dad7cd] drop-shadow-lg"
          >
            <span>{heroTitlePart1}</span>
            <br />
            <TypingEffect text={heroTitlePart2} className="text-[#a3b18a]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-3xl mx-auto mt-6 text-lg md:text-xl text-[#dad7cd]"
          >
            <TypingEffect text={heroDescription} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col gap-4 mt-10 sm:flex-row"
          >
            <Link
              to="/portfolio"
              className="px-8 py-3 font-bold text-[#344e41] rounded-lg bg-[#a3b18a] hover:bg-[#588157] hover:text-white shadow-lg transition-all duration-300"
            >
              Explore Our Work
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 font-bold border-2 border-[#a3b18a] text-[#a3b18a] rounded-lg hover:bg-[#a3b18a] hover:text-[#344e41] hover:scale-105 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </div>

      {/* About Section */}
      <Section3D>
        <section className="relative py-20 bg-transparent">
          <div className="relative z-10 container mx-auto px-4 text-center">
            <AnimateInView>
              <div className="max-w-4xl mx-auto p-8 bg-[#344e41]/20 rounded-xl shadow-2xl border border-[#a3b18a]/50">
                <h2 className="text-4xl font-bold text-[#344e41] mb-6 md:text-5xl">
                  About Our Studio
                </h2>
                <p className="text-xl text-[#344e41] leading-relaxed">
                  With expertise in 3D design and AI, we craft immersive
                  experiences that engage and convert. Creativity meets
                  technology to deliver futuristic solutions.
                </p>
              </div>
            </AnimateInView>
          </div>
        </section>
      </Section3D>

      {/* Services Section */}
      <Section3D>
        <section className="relative py-20 bg-[#344e41]">
          <div className="relative z-10 container mx-auto px-4">
            <AnimateInView>
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-[#dad7cd] mb-6 md:text-5xl">
                  Our Services
                </h2>
                <p className="text-xl text-[#dad7cd]/90 max-w-2xl mx-auto">
                  Discover how we transform ideas into immersive digital
                  experiences.
                </p>
              </div>
            </AnimateInView>

            <div className="flex flex-col lg:flex-row items-center gap-10">
              {/* Left Side: Text */}
              <div className="lg:w-1/2 space-y-6">
                <h3 className="text-2xl font-bold text-[#a3b18a]">
                  Our Core Services
                </h3>
                <p className="text-lg text-[#dad7cd] leading-relaxed">
                  We specialize in advanced technologies to bring your vision to
                  life:
                </p>
                <TypingEffect 
                  text={professionalText} 
                  className="text-lg text-[#dad7cd] leading-relaxed"
                />
              </div>

              {/* Right Side: Auto-changing Square Image */}
              <div className="lg:w-1/2 flex justify-center">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="w-[450px] h-[450px] rounded-lg overflow-hidden shadow-2xl border-4 border-[#a3b18a]"
                >
                  <img
                    src={services[currentIndex].image}
                    alt={services[currentIndex].title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </Section3D>

      {/* CTA Section */}
      <Section3D>
        <section className="relative py-20 bg-transparent">
          <div className="relative z-10 container mx-auto px-4 text-center">
            <AnimateInView>
              <div className="max-w-2xl mx-auto p-8 bg-[#344e41]/20 rounded-xl shadow-2xl border border-[#a3b18a]/50">
                <h2 className="text-4xl font-bold text-[#344e41] mb-6 md:text-5xl">
                  Ready to Start Your Project?
                </h2>
                <p className="text-xl text-[#344e41] mb-8">
                  Let’s bring your vision alive with our 3D and AI expertise.
                </p>
                <Link
                  to="/contact"
                  className="inline-block px-8 py-4 font-bold text-lg text-[#344e41] rounded-lg bg-[#a3b18a] hover:bg-[#dad7cd] hover:scale-105 shadow-lg transition-all duration-300"
                >
                  Start Your Journey
                </Link>
              </div>
            </AnimateInView>
          </div>
        </section>
      </Section3D>
    </AnimatedPage>
  );
};

export default Home;
