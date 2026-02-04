import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import ParticlesBackground from "../Components/ParticlesBackground";
import Avatar from "../assets/avator.png";

const socials = [
  { icon: FaTwitter, label: "X", href: "https://x.com/home" },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdulmujeebniazi/",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/AbdulMujeeb2025",
  },
];

const glowVariant = {
  initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" },
  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
  tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } },
};

const Home = () => {
  const roles = useMemo(() => ["Web Developer", "WordPress Developer", "Wordpress Website"], []);
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(
      () => {
        if (!deleting && subIndex < current.length) {
          setSubIndex((v) => v + 1);
        } else if (!deleting && subIndex === current.length) {
          setTimeout(() => setDeleting(true), 1200);
        } else if (deleting && subIndex > 0) {
          setSubIndex((v) => v - 1);
        } else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((p) => (p + 1) % roles.length);
        }
      },
      deleting ? 40 : 60,
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, roles]);

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">
      <ParticlesBackground />

      {/* Glow Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-125 max-h-125 rounded-full bg-linear-to-r from-[#302b62] via-[#00bf8f] to-[#1cd8d2] opacity-20 md:opacity-10 blur-[100px] md:blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-125 max-h-125 rounded-full bg-linear-to-r from-[#302b62] via-[#00bf8f] to-[#1cd8d2] opacity-20 md:opacity-10 blur-[100px] md:blur-[150px] animate-pulse delay-500"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-15 grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center h-full text-center lg:text-left">
          <div className="w-full lg:pr-24 mx-auto max-w-3xl">
            {/* Typing Text */}
            <motion.div
              className="mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide min-h-[1.6em]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span>{roles[index].substring(0, subIndex)}</span>
              <span
                className="inline-block w-0.5 ml-1 bg-white animate-pulse align-middle"
                style={{ height: "1em" }}
              ></span>
            </motion.div>
          </div>

          {/* Name Heading */}
          <motion.h1
            className="font-bold text-4xl sm:text-3xl md:text-4xl lg:text-5xl bg-clip-text text-transparent bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] drop-shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Hello, I am <br />
            <span className="text-white font-bold text-5xl sm:text-2xl md:text-4xl lg:text-5xl lg:whitespace-nowrap">
              Abdul Mujeeb Khan Niazi
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I turn complex ideas into simple, elegant, and functional websites
            that deliver seamless user experiences and modern design.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="mt-10 flex flex-wrap lg:justify-start justify-center gap-6 items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-full text-white font-medium bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] shadow-lg hover:scale-105 transition-all"
            >
              View My Work
            </a>
            <a
              href="Resume.pdf"
              download
              className="px-6 py-3 rounded-full text-black font-medium bg-white hover:bg-gray-200 hover:scale-105 transition-all"
            >
              My Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <div className="mt-10 flex gap-5 text-2xl md:text-3xl justify-center lg:justify-start">
            {socials.map(({ icon: Icon, label, href }, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <motion.div
                  variants={glowVariant}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  className="text-gray-300"
                >
                  <Icon />
                </motion.div>
              </a>
            ))}
          </div>
        </div>
        <div className="relative lg:block ">
          <div
            className="absolute top-1/2 pointer-events-none -translate-y-1/2 "
            style={{
              right: "70px",
              width: "min(22vw, 410px)",
              height: "min(40vw, 760px)",
              borderRadius: "50%",
              filter: "blur(38px)",
              opacity: 0.32,
              background:
                "conic-gradient(from 0deg, #1cd8d2, #00bf8f, #302b63, #1cd8d2)",
            }}
          />
          <motion.img
            src={Avatar}
            alt="Avatar"
            className="absolute top-1/2 -translate-y-1/2 object-contain select-none pointer-events-none hidden lg:block"
            style={{
              right: "30px",
              width: "min(45vw, 780px)",
              maxHeight: "90vh",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
