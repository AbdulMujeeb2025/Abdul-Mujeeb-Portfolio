import { useEffect, useRef, useState } from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";

const projects = [
  {
    title: "NK Studio",
    image: img1,
    link: "https://example.com",
    bg: "#0D4D3D",
  },
  {
    title: "Gamily",
    image: img2,
    link: "https://example.com",
    bg: "#3884D3",
  },
  {
    title: "Hungry Tiger",
    image: img3,
    link: "https://example.com",
    bg: "#DC9317",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;

      const sectionTop = sectionRef.current.offsetTop;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      const progress = scrollY - sectionTop;

      if (progress < 0) return;

      const index = Math.min(
        projects.length - 1,
        Math.floor(progress / vh)
      );

      setActiveIndex(index);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative transition-colors duration-500"
      style={{
        height: `${projects.length * 100}vh`,
        backgroundColor: projects[activeIndex].bg,
      }}
    >
      {/* Sticky container */}
      <div className="sticky top-0 py-10 h-screen flex flex-col items-center justify-center text-white">

        {/* Heading */}
        <h2 className="text-3xl font-semibold mb-8 z-10">
          My Work
        </h2>

        {/* Projects */}
        <div className="relative w-full flex-1 flex items-center justify-center">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`absolute top-1/2 left-1/2 
              w-[85%] max-w-[1200px]
              -translate-x-1/2 -translate-y-1/2
              transition-all duration-500 ease-out
              ${
                activeIndex === index
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0"
              }`}
            >
              {/* Title */}
              <h3 className="text-[clamp(2rem,4vw,3rem)] font-semibold italic ">
                {project.title}
              </h3>

              {/* Image */}
              <div className="relative w-full mb-30 overflow-hidden rounded-xl h-[62vh] sm:h-[66vh] shadow-3xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <a
          href={projects[activeIndex].link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-10 z-30 px-7 py-3 bg-white/90 backdrop-blur text-black font-semibold rounded-lg hover:bg-white transition"

        >
          View Project
        </a>
      </div>
    </section>
  );
}
