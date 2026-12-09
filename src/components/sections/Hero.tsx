import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Download, MapPin, Phone } from 'lucide-react';
import { useState, useEffect, lazy, Suspense } from 'react';

// Lazy load the 3D scene since three.js/@react-three are heavy and purely decorative
const FloatingGeometry = lazy(() => import('../3d/FloatingGeometry'));

const roles = [
  'Software Engineer',
  'Full Stack Developer',
  'Spring Boot Microservices Developer',
  'Node.js Backend Developer',
  'DevOps Engineer',
  'Linux System Administrator',
  'Infrastructure Automation Engineer',
];

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sriranjan-kapilan-4772351bb/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/Kapilan1998',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'Medium',
    href: 'https://medium.com/@sriranjankapilan',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: 'https://x.com/skapilan1998',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/14QGhBDBFFF/?mibextid=wwXIfr',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  // Skip the decorative 3D scene on small screens to save mobile bandwidth/battery
  const [showFloatingGeometry, setShowFloatingGeometry] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    setShowFloatingGeometry(mql.matches);
    const handleChange = (e: MediaQueryListEvent) => setShowFloatingGeometry(e.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg pt-16 md:pt-8">
      {showFloatingGeometry && (
        <Suspense fallback={null}>
          <FloatingGeometry />
        </Suspense>
      )}

      {/* gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          {/* profile photo */}
                    <motion.div variants={itemVariants} className="mb-6 md:mt-16 mt-12">
            <motion.div
              className="w-48 h-48 md:w-60 md:h-60 lg:w-72 lg:h-72 mx-auto rounded-full overflow-hidden border-4 border-primary/50 glow-primary relative"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src="/kapilan.webp"
                alt="Profile"
                // React 18 only forwards the lowercase attribute; camelCase triggers a warning and is dropped
                {...{ fetchpriority: 'high' }}
                className="w-full h-full object-cover"
                style={{
                  transform: 'translateX(-5%) scale(1.1)' // Move left 5% and zoom 10%
                }}
              />
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-4 py-2 rounded-full glass text-sm font-mono text-primary">
              &lt;{' '}
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block"
                >
                  {roles[currentRole]}
                </motion.span>
              </AnimatePresence>
              {' '}/&gt;
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight"
          >
            Full Stack &{' '}
            <span className="gradient-text">DevOps</span>
            <br />
            Engineer
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 text-balance px-4 relative"
          >
            Software Engineer with <span className="text-primary font-semibold">3.5 years</span> of experience in
            <span className="relative inline-block mx-1">
              full stack development with React, Node.js and Spring Boot ,
              <svg
                className="absolute -bottom-1 left-0 w-full h-2 text-primary overflow-visible"
                viewBox="0 0 100 8"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0,4 Q25,1 50,4 T100,4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1.5, ease: "easeInOut" }}
                />
              </svg>
            </span>

            <span className="relative inline-block mx-1">
              DevOps
              <svg
                className="absolute -bottom-1 left-0 w-full h-2 text-accent overflow-visible"
                viewBox="0 0 100 8"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0,4 Q25,7 50,4 T100,4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 2, ease: "easeInOut" }}
                />
              </svg>
            </span>
             and
            <span className="relative inline-block mx-1">
              cloud technologies
              <svg
                className="absolute -bottom-1 left-0 w-full h-2 text-primary overflow-visible"
                viewBox="0 0 100 8"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0,4 Q25,1 50,4 T100,4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 2.5, ease: "easeInOut" }}
                />
              </svg>
            </span>
            .
          </motion.p>

          {/* contact details */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 mb-6 text-lg md:text-xl text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 md:w-6 md:h-6 text-primary" />
              <span>Colombo, Srilanka</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 md:w-6 md:h-6 text-primary" />
              <span>+94 774740186</span>
            </div>
          </motion.div>


          {/* buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 md:gap-4 mb-6 px-4"
          >
            <motion.a
              href="#projects"
              className="group w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-base md:text-lg flex items-center justify-center gap-2 glow-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 50px hsl(var(--primary) / 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </motion.a>

            <motion.a
              href="/pdf/Sriranjan_Kapilan_FullStack_Resume.pdf"
              download="Sriranjan_Kapilan_FullStack_Resume.pdf"
              className="group w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold text-base md:text-lg relative overflow-hidden transition-all duration-300 bg-gradient-to-br from-background/50 to-background/30 backdrop-blur-sm border border-black/15 dark:border-white/10 hover:border-primary/30"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 10px 30px -10px rgba(var(--primary), 0.2)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* gradient overlay on hover */}
              <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:via-primary/3 group-hover:to-accent/5 transition-all duration-500 -z-10"></span>

              <span className="flex items-center justify-center gap-2 whitespace-nowrap">
                <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <span className="text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                  Download Resume (Full Stack)
                </span>
              </span>
            </motion.a>

            <motion.a
              href="/pdf/Sriranjan_Kapilan_DevOps_Resume.pdf"
              download="Sriranjan_Kapilan_DevOps_Resume.pdf"
              className="group w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold text-base md:text-lg relative overflow-hidden transition-all duration-300 bg-gradient-to-br from-background/50 to-background/30 backdrop-blur-sm border border-black/15 dark:border-white/10 hover:border-primary/30"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 10px 30px -10px rgba(var(--primary), 0.2)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* gradient overlay on hover */}
              <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:via-primary/3 group-hover:to-accent/5 transition-all duration-500 -z-10"></span>

              <span className="flex items-center justify-center gap-2 whitespace-nowrap">
                <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <span className="text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                  Download Resume (DevOps)
                </span>
              </span>
            </motion.a>

          </motion.div>

          {/* social media attachents */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 md:w-12 md:h-12 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;