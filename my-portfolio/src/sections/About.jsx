import { motion } from "framer-motion";
import React from "react";
import p from "../assets/p.jpg";

export default function About() {
  const stats = [
    { label: "Experience", value: "1+ years" },
    { label: "Speciality", value: "Full Stack " },
    { label: "Focus", value: "Performance & UX" },
  ];

  const glows = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px]",
    "bottom-0 right-10 w-[420px] h-[420px] opacity-15 blur-[140px] delay-300",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px]",
  ];

  return (
    <section
      id="about"
      className="min-h-screen w-full flex items-center justify-center relative bg-black text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        {glows.map((c, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse ${c}`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 py-20 flex flex-col gap-12">
        <motion.div
          className="flex flex-col md:flex-row items-center md:items-stretch gap-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.div className="relative w-[160] h-[160] md:w-[200px] md:h-[200px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-r from-[#1cd8d2]/20 to-[#302b63]/20 border border-#1cd8d2/25"
          whileHover={{scale:1.02}}
          transition={{type:"spring" , stiffness:200 , damping:18}}
          >
            <img src={p} alt="profile" className="absolute inset-0" />
          </motion.div>
          <div className="flex-1 flex flex-col justify-center text-center md:text-left">
            <h2 className="text-2xl font-bold">Abdul Mujeeb</h2>
            <p className="text-gray-100 mt-2">Full Stack Developer</p>
            <p className="mt-4 text-lg leading-relaxed text-gray-300 text-base sm:text-lg max-w-2xl md:max-w-3xl">
              I am a passionate web developer with expertise in creating dynamic
              and responsive web applications. With a strong foundation in both
              front-end and back-end technologies, I strive to build seamless
              user experiences. My goal is to continuously learn and adapt to
              the ever-evolving tech landscape while delivering high-quality
              solutions.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="px-6 py-5 min-w-[180px] rounded-2xl  bg-white/5  border border-white/10 backdrop-blur shadow-lg text-center hover:bg-white/10 transition-all duration-300"
                >
                  <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                  <span className="text-xl font-semibold text-white">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <a href="#projects" className="mt-6 inline-block px-6 py-3 bg-white border border-white/20 rounded-2xl text-black transition-all duration-300">
                View Projects
              </a>
              <a href="#contact" className="mt-6 inline-block px-6 py-3 bg-white/10 border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all duration-300">
                Get in Touch
              </a>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h3 className="text-xl font-semibold mb-4">About Me</h3>
          <p className="text-gray-300 leading-relaxed">
            I am a Full Stack Developer who enjoys building fast, user-friendly web applications. I work across the frontend and backend, using modern tools to create clean, maintainable solutions.
          </p>
          <p className="text-gray-300 leading-relaxed">
            I focus on writing quality code and designing interfaces that feel simple and intuitive for users.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
