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
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer Intern - Data Platform</h4>
                <h5>Fam (formerly FamPay)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Data platform work on AWS EKS for a UPI payments app. Built a self-serve JupyterHub platform with one sandboxed pod per analyst, OIDC login, read-only Trino access per group, egress locked to a proxy and audit logs (Helm, Karpenter, Pulumi; 143 tests; live in UAT). Built a Spark job on EKS, orchestrated by Airflow, that compacts a CDC log on S3 to one Parquet file per day behind data-quality checks: 9x faster lookups in a 100-day benchmark, and 4 revenue pipelines now wait for it. Found and fixed a memory bug in a Go CDC service, enabling a modelled ~90% cut in S3 PUT requests. My changes go through a pre-merge review loop: an independent LLM reviewer runs a checklist distilled from past review threads, and I triage each finding before human review.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
