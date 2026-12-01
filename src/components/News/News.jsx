import { useEffect, useRef, useState } from "react";
import "./news.css";

const categories = [
  { id: "all", label: "All" },
  { id: "grants", label: "Grants/Awards" },
  { id: "publications", label: "Publications and Presentations" },
  { id: "demos", label: "Demos" },
];

const categoryLabels = {
  grants: "Grants/Awards",
  publications: "Publications and Presentations",
  demos: "Demos",
};

const newsItems = [
  {
    date: "November 2026",
    category: "grants",
    event:
      'OVAL was selected for a <a href="https://hai.stanford.edu/news/stanford-hai-backs-ambitious-ai-projects-with-2026-hoffman-yee-grants">2026 Stanford HAI Hoffman-Yee Grant</a> for "Making Precision Medicine a Reality with Human-Centered AI." The team is developing Scientific Researcher, an open-source AI platform that helps specialists investigate treatment questions existing studies cannot answer. <a href="https://hai.stanford.edu/research/grant-programs/hoffman-yee-research-grants?section=2026-grant-recipients">Read project description</a>.',
  },
  {
    date: "October 2026",
    category: "grants",
    event:
      '<a href="https://aclanthology.org/2026.emnlp-main.2598/">Accountable AI with Grounded, Faithful, Consistent, Actionable Rationales: A Case Study in Clinical Trial Matching with VERDICT</a> by Zikai Zhou, Yufei Jin, Yilin Xu, Yu-Chiang Wang, Chieh-Ju Chao, and Monica Lam received an <a href="https://2026.emnlp.org/program/awards_papers/#outstanding-papers">Outstanding Paper Award</a> at EMNLP 2026.',
  },
  {
    date: "October 2026",
    category: "publications",
    event:
      'Cyrus Zhou presented the paper <a href="https://arxiv.org/abs/2604.08849">SatIR: Scalable High-Recall Constraint-Satisfaction-Based Information Retrieval for Clinical Trials Matching</a> at the 2026 Conference on Language Modeling (COLM), San Francisco, USA.',
  },
  {
    date: "October 2026",
    category: "publications",
    event:
      'Shicheng Liu presented the paper <a href="https://arxiv.org/abs/2604.06474">DataSTORM: Deep Research on Large-Scale Databases using Exploratory Data Analysis and Data Storytelling</a> at the 2026 Conference on Language Modeling (COLM), San Francisco, USA.',
  },
  {
    date: "October 2026",
    category: "publications",
    event:
      'Shicheng Liu released the preprint <a href="https://arxiv.org/abs/2610.23845">AI-Driven Reproducibility and Analytical Robustness in Scientific Discovery</a>.',
  },
  {
    date: "October 2026",
    category: "publications",
    event:
      'Harshit Joshi and Priyank Shethia released the preprint <a href="https://arxiv.org/abs/2610.18025">SHELDON: Reasoning through Dual Search over Hypothesis and Observation Spaces</a>.',
  },
  {
    date: "October 2026",
    category: "demos",
    event:
      '<a href="https://conversations.heynoora.com">Noora Social Conversations</a> launches as a free public beta to help people practice scenarios for empathy, question-asking, compliments, and more.',
  },
  {
    date: "August 2026",
    category: "grants",
    event:
      'Shicheng Liu, Harshit Joshi, Priyank Shethia, and Jiuding Sun represented Stanford and took first place in the inaugural <a href="https://www.databricks.com/blog/evaluating-ai-agents-live-grounded-reasoning-cup">Databricks Grounded Reasoning Cup</a>.',
  },
  {
    date: "November 2025",
    category: "publications",
    event:
      'Sina Semnani presented the paper <a href="https://aclanthology.org/2025.emnlp-main.1763/">CHURRO: Making History Readable with an Open-Weight Large Vision-Language Model for High-Accuracy, Low-Cost Historical Text Recognition</a> at the 2025 Conference on Empirical Methods in Natural Language Processing (EMNLP), Suzhou, China.',
  },
  {
    date: "February 2025",
    category: "publications",
    event:
      'OVAL hosted <a href="https://hai.stanford.edu/events/first-workshop-public-ai-assistant-world-wide-knowledge-wwk">The First Workshop of a Public AI Assistant to World Wide Knowledge (WWK)</a>, February 13–14, 2025, with sponsorship from the Alfred P. Sloan Foundation and Stanford HAI.',
  },
  {
    date: "November 2024",
    category: "publications",
    event:'Shicheng Liu and Sina Semnani presented the paper <a href="https://arxiv.org/abs/2407.11417">SPINACH: SPARQL-Based Information Navigation for Challenging Real-World Questions</a> at the 2024 Conference on Empirical Methods in Natural Language Processing (EMNLP), Miami, Florida, USA.'
  },
  {
    date: "November 2024",
    category: "publications",
    event:'Yucheng Jiang presented the paper <a href="https://arxiv.org/abs/2408.15232">Into the Unknown Unknowns: Engaged Human Learning through Participation in Language Model Agent Conversations</a> at the 2024 Conference on Empirical Methods in Natural Language Processing (EMNLP), Miami, Florida, USA.'
  },
  {
    date: "November 2024",
    category: "publications",
    event:'Kazuaki Furumai presented the paper <a href="https://arxiv.org/abs/2407.03585">Zero-shot Persuasive Chatbots with LLM-Generated Strategies and Information Retrieval</a> at the 2024 Conference on Empirical Methods in Natural Language Processing (EMNLP), Miami, Florida, USA.'
  },
  {
    date: "August 2024",
    category: "publications",
    event:
      'Jialiang Xu presented the paper <a href="https://arxiv.org/abs/2406.00562">SPAGHETTI: Open-Domain Question Answering from Heterogeneous Data Sources with Retrieval and Semantic Parsing</a> at the 62nd Annual Meeting of the Association for Computational Linguistics (ACL), Bangkok, Thailand.'
  },
  {
    date: "June 2024",
    category: "grants",
    event:
    '<a href="https://arxiv.org/abs/2305.14292">WikiChat: Stopping the hallucination of large language model chatbots by few-shot grounding on Wikipedia</a> won <a href="https://x.com/wikiworkshop/status/1803793163665977481">The Wikimedia Foundation Research Award of the Year 2024</a>!',
  },
  {
    date: "June 2024",
    category: "publications",
    event:
    'Yijia Shao presented the paper <a href="https://arxiv.org/abs/2402.14207">Assisting in Writing Wikipedia-like Articles From Scratch with Large Language Models</a> at the 2024 North American Chapter of Association for Computational Linguistics (NAACL), Mexico City, Mexico.',
  },
  {
    date: "June 2024",
    category: "publications",
    event:
    'Shicheng Liu presented the paper <a href="https://arxiv.org/abs/2311.09818">SUQL: Conversational Search over Structured and Unstructured Data with Large Language Models</a> at the 2024 North American Chapter of Association for Computational Linguistics (NAACL), Mexico City, Mexico.',
  },
  {
    date: "May 2024",
    category: "grants",
    event:
    '3 OVAL projects are awarded <a href="https://brown.columbia.edu/2024-25-magic-grants/">2024-2025 Magic Grants</a>! "African History from the Bottom Up with LLM-Augmented Agents" led by Sina Semnani, "Cross-Lingual Multi-Perspective News" led by Jialiang Xu, and "DataTalk: All Documents and Data, All at Once, All Verified" led by Shicheng Liu.',
  },
  {
    date: "Mar 2024",
    category: "publications",
    event:
    'Jackie Yang presented the paper <a href="https://jya.ng/amma">AMMA: Adaptive Multimodal Assistants Through Automated State Tracking and User Model-Directed Guidance Planning</a> at the 2024 IEEE Conference on Virtual Reality and 3D User Interfaces (VR), Orlando, FL.',
  },
  {
    date: "Dec 2023",
    category: "publications",
    event:
      'Elizaveta Pertseva presented the paper <a href="https://arxiv.org/abs/2305.14202">Fine-tuned LLMs Know More, Hallucinate Less with Few-Shot Sequence-to-Sequence Semantic Parsing over Wikidata</a> at the 2023 Conference on Empirical Methods in Natural Language Processing (EMNLP), Singapore.',
  },
  {
    date: "Dec 2023",
    category: "publications",
    event:
      'Sina Semnani presented the paper <a href="https://arxiv.org/abs/2305.14292">WikiChat: Stopping the Hallucination of Large Language Model Chatbots by Few-Shot Grounding on Wikipedia</a> at the Findings of the 2023 Conference on Empirical Methods in Natural Language Processing (EMNLP), Singapore.',
  },
  {
    date: "July 2023",
    category: "publications",
    event:
      'Mehrad Moradshahi presented the paper <a href=https://arxiv.org/abs/2306.17674">X-RiSAWOZ: High-Quality End-to-End Multilingual Dialogue Datasets and Few-shot Agents</a> at the Association for Computational Linguistics (ACL), Toronto, Canada.',
  },
  {
    date: "May 2023",
    category: "publications",
    event:
      'Monica Lam presented a plenary talk "Controlling and Grounding Large Language Models for Conversational Assistants" at the Xpo Research Symposium of the Institute for Computational and Mathematical Engineering.',
  },
  {
    date: "May 2023",
    category: "publications",
    event:
      'Mehrad Moradshahi presented two papers <a href="https://arxiv.org/abs/2302.09424">Zero and Few-Shot Localization of Task-Oriented Dialogue Agents with a Distilled Representation</a> and <a href="https://arxiv.org/abs/2111.02574">Contextual Semantic Parsing for Multilingual Task-Oriented Dialogues</a> at the European Chapter of the Association for Computational Linguistics (EACL), Dubrovnik, Croatia.',
  },
  {
    date: "Nov 2022",
    category: "publications",
    event:
      "Monica Lam presented a keynote at the 9th International Conference on Information Management and Big Data (SIMBig) in Lima, Peru.",
  },
  {
    date: "Nov 2022",
    category: "publications",
    event:
      'Monica Lam presented a keynote on "Taming Neural Language Models into Trustworthy Conversational Virtual Assistants" at the Open Data Science Conference in San Francisco.',
  },
];

export default function News() {
  const [active, setActive] = useState("all");
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const visible =
    active === "all"
      ? newsItems
      : newsItems.filter((item) => item.category === active);

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div>
      <div className="news-header">
        <h4>News</h4>
        <div className="news-filter-menu" ref={menuRef}>
          <button
            type="button"
            className={`news-filter-toggle${active === "all" ? "" : " is-filtered"}`}
            aria-expanded={open}
            aria-label={
              active === "all"
                ? "Filters"
                : `Filters, ${categoryLabels[active]}`
            }
            onClick={() => setOpen((value) => !value)}
          >
            {active !== "all" && (
              <span className={`news-label news-label-${active}`}>
                {categoryLabels[active]}
              </span>
            )}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={active === "all" ? "none" : "currentColor"}
              stroke="currentColor"
              strokeWidth="1.7"
              className="news-filter-icon"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5h18l-7 8.2V19l-4 2v-7.8L3 5z"
              />
            </svg>
          </button>
          {open && (
            <div className="news-filters" role="group" aria-label="Filter news">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className="news-filter"
                  aria-pressed={active === category.id}
                  onClick={() => {
                    setActive(category.id);
                    setOpen(false);
                  }}
                >
                  {category.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <ul>
        {visible.map((item, index) => (
          <li key={`${item.date}-${index}`}>
            <p className="py-2 text-lg">
              <span className="opacity-50">{item.date}</span>{" "}
              <span className={`news-label news-label-${item.category}`}>
                {categoryLabels[item.category]}
              </span>{" "}
              <span className="opacity-50">—</span>{" "}
              <span
                className="news-link"
                dangerouslySetInnerHTML={{ __html: item.event }}
              ></span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
