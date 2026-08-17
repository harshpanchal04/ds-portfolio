import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I build production systems at the intersection of AI infrastructure and low-level engineering - from multi-agent orchestration frameworks and LLM evaluation pipelines to lock-free C++ data transport. I've shipped code at Urban Company, Piramal Finance, and RagaAI, working on everything from AR spatial computing to McKinsey-led data operations to guardrail benchmarking for enterprise AI. Currently pursuing my B.Sc. (Hons) in Computer Science at BITS Pilani.
        </p>
      </div>
    </div>
  );
};

export default About;
