import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I'm a Software Engineer Intern on the data platform team at Fam (formerly FamPay), building Spark, Kubernetes and Go infrastructure on AWS for a UPI payments app. I like systems work end to end - from data pipelines on EKS and LLM evaluation to lock-free C++ data transport and a native Android video player I measure under throttled networks. Before Fam I shipped code at Urban Company, Piramal Finance, and RagaAI, from AR spatial computing to McKinsey-led data operations to guardrail benchmarking for enterprise AI. Currently pursuing my B.Sc. (Hons) in Computer Science at BITS Pilani.
        </p>
      </div>
    </div>
  );
};

export default About;
