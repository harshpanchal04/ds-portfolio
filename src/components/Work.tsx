import { useEffect } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "HLS Video Player",
    category: "Android / Video Streaming",
    tools: "Kotlin, Jetpack Compose, Media3 ExoPlayer, Go",
    image: "/images/hls-player.jpg",
    link: "https://github.com/harshpanchal04/hls-player",
    alt: "HLS Video Player on Android with its playback stats overlay",
  },
  {
    name: "Jarvis v0",
    category: "AI Runtime",
    tools: "Python, LangGraph, bitnet.cpp, LiteLLM, MCP, Docker",
    image: "/images/jarvis.png",
    link: "https://docs.google.com/document/d/1LbdyQQ2V0l2wz2Z0OZirwNYaxGNmJJT7mEdeZen0pJY/edit?usp=sharing",
    alt: "Jarvis v0 architecture diagram",
  },
  {
    name: "HFT Market Data System",
    category: "Systems Engineering",
    tools: "C++17, POSIX Shared Memory, std::atomic, Boost.ASIO, CMake",
    image: "/images/hft.jpg",
    link: "https://github.com/harshpanchal04/Market-Data-System-HFT",
    alt: "HFT Market Data Distribution System",
  },
  {
    name: "Impactra",
    category: "HR Tech / AI",
    tools: "Node.js, Redis, BullMQ, PostgreSQL, React, LLMs",
    image: "/images/impactra.png",
    link: "https://impactra.vercel.app/",
    alt: "Impactra developer performance analyzer dashboard",
  },
  {
    name: "TrustLoop",
    category: "AI Safety",
    tools: "Python, LangGraph, TF-IDF, Groq, Streamlit, FastAPI",
    image: "/images/trustloop.png",
    link: "https://trustloop-7secpxplezrvrappc6vosae.streamlit.app/",
    alt: "TrustLoop AI security questionnaire automation",
  },
  {
    name: "ARC Engine",
    category: "Research Discovery",
    tools: "Python, FastAPI, SQLite, Groq API, EPO Patent API",
    image: "/images/arc-engine.png",
    link: "https://github.com/harshpanchal04/ARC-Engine",
    alt: "ARC Engine abandoned research commercializer",
  },
  {
    name: "VibeMap",
    category: "Mobile App",
    tools: "React Native, Expo, TypeScript, Gemini API, Stripe",
    image: "/images/vibemap.jpg",
    link: "https://github.com/harshpanchal04/VibeMap/tree/feature/production-full-stack",
    alt: "VibeMap AI travel concierge app",
  },
];

const Work = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`,
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
    });
    return () => ctx.revert();
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.alt} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
