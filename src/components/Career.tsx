import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development Intern</h4>
                <h5>Urban Company</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built AR interior visualization for Meta Quest 3 and Apple Vision Pro. Resolved occlusion instability via spatial anchoring algorithms, improving texture visibility by 60%. Shipped production C#/Unity code with strict memory management on edge devices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Big Data Intern - AI & Insights</h4>
                <h5>Piramal Capital & Housing Finance</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Engineered end-to-end data pipeline (WhatsApp to Snowflake to SQL to Power BI) for McKinsey-led Project Spurthi. Automated reporting via Python and VBA, cutting manual effort by 20%. Region grew disbursements from ~800Cr to ~1,200Cr.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science Intern</h4>
                <h5>RagaAI Inc.</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built the test infrastructure for RagaAI Catalyst from scratch - unit, regression, and E2E tests with GitHub Actions CI. Architected and benchmarked guardrail detection across hallucination, PII leakage, NSFW, and custom business rules using synthetic and real datasets spanning healthcare and sports verticals. Ran fine-tuning experiments to fully round out the evaluation story. Improved AI system traceability by 30% via the evaluation timeline feature in AgentNeo. Integrated Catalyst across 7 agent frameworks: LangChain, LangGraph, CrewAI, Haystack, OpenAI Agents, SmolAgents, and LlamaIndex.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
