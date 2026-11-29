/* ===========================================================
   mis-terms.js — BMIS 235 key terms (shared by both study tools)
   Every definition below is copied word for word from the class
   textbook's Key Terms pages (bmis235-cv3.pages.dev), Chapters 1-7,
   the chapters covered in the Canvas modules.
   =========================================================== */
const MIS_SOURCE = "https://bmis235-cv3.pages.dev/";

const MIS_CHAPTERS = {
  1: "Technology as the Strategic Foundation of Business",
  2: "Hardware, Software, and Systems Fundamentals",
  3: "Networks, Communication, and Connected Systems",
  4: "Data Management and Business Analytics",
  5: "Process Automation in Business Operations",
  6: "Artificial Intelligence and Machine Learning in Business",
  7: "Technology Evaluation, Systems Development, and Strategic Management"
};

const MIS_TERMS = [
  // Chapter 1
  { ch: 1, term: "Information System (IS)", def: "A structured integration of people, processes, data, and technology that supports business operations and decision-making." },
  { ch: 1, term: "Digital Transformation", def: "The strategic integration of digital technologies that reshape business models, processes, and customer experiences." },
  { ch: 1, term: "Competitive Advantage", def: "The ability to outperform rivals through unique resources or capabilities, often enabled by superior use of IS." },
  { ch: 1, term: "Business Process", def: "A structured set of activities that produce a product or service, often optimized through IS." },
  { ch: 1, term: "Enterprise System (ERP)", def: "Large-scale platforms that integrate finance, HR, supply chain, and other business functions across an organization." },
  { ch: 1, term: "Transaction Processing System (TPS)", def: "Systems that capture and process daily business transactions like sales or reservations." },
  { ch: 1, term: "Business Intelligence (BI)", def: "Tools and practices for analyzing data to provide insights and support decision-making." },
  { ch: 1, term: "Digital Ecosystem", def: "The interconnected network of technologies, partners, and platforms that support digital business operations." },
  { ch: 1, term: "Systems Thinking", def: "A holistic approach to understanding how business functions and technologies interact within larger systems." },
  { ch: 1, term: "Data Governance", def: "Policies and practices ensuring data accuracy, security, and ethical use across the organization." },
  // Chapter 2
  { ch: 2, term: "Application Software", def: "Programs designed to accomplish specific business tasks, from productivity tools to ERP and CRM systems." },
  { ch: 2, term: "Digital Infrastructure", def: "The combined foundation of hardware, software, and networks that enable digital business operations." },
  { ch: 2, term: "Digitization", def: "The process of converting analog information into digital formats that can be stored, processed, and analyzed." },
  { ch: 2, term: "Hardware", def: "Physical components of technology systems, from CPUs and memory to IoT devices and mobile hardware." },
  { ch: 2, term: "Middleware", def: "Software that connects different applications and systems, enabling integration and communication." },
  { ch: 2, term: "Operating System (OS)", def: "System software that manages hardware resources and provides the platform for applications." },
  { ch: 2, term: "Processing Unit (CPU/GPU)", def: "The \"brain\" of computing systems, executing instructions and powering performance." },
  { ch: 2, term: "Software", def: "Programs and applications that provide instructions to hardware, including operating systems, enterprise software, and middleware." },
  { ch: 2, term: "Storage", def: "Devices and technologies (e.g., HDDs, SSDs, cloud storage) that retain business data for long-term use." },
  { ch: 2, term: "Virtualization", def: "Technology that allows multiple operating systems or applications to run on one physical machine, improving efficiency and scalability." },
  // Chapter 3
  { ch: 3, term: "Local Area Network (LAN)", def: "A private, high-speed network that connects devices within a limited area like an office or campus." },
  { ch: 3, term: "Wide Area Network (WAN)", def: "A network spanning large geographic areas, linking multiple LANs via the internet or private systems." },
  { ch: 3, term: "Bandwidth", def: "The maximum rate of data transfer across a network; influences speed and reliability." },
  { ch: 3, term: "Latency", def: "The time delay in transmitting data; critical for real-time applications like video calls or trading." },
  { ch: 3, term: "Virtual Private Network (VPN)", def: "An encrypted tunnel that secures data transmitted over public networks." },
  { ch: 3, term: "Cloud Computing", def: "The delivery of computing resources (servers, storage, applications) over the internet." },
  { ch: 3, term: "Software as a Service (SaaS)", def: "Cloud-delivered applications accessed via subscription." },
  { ch: 3, term: "Platform as a Service (PaaS)", def: "Cloud platforms enabling developers to build and deploy applications without managing infrastructure." },
  { ch: 3, term: "Infrastructure as a Service (IaaS)", def: "Cloud services providing virtualized computing resources like servers and storage." },
  { ch: 3, term: "Edge Computing", def: "Processing data closer to its source (e.g., IoT devices) to reduce latency and improve efficiency." },
  // Chapter 4
  { ch: 4, term: "Database", def: "A structured collection of data stored electronically, typically managed by a DBMS." },
  { ch: 4, term: "Database Management System (DBMS)", def: "Software that manages databases and enables data creation, retrieval, and administration." },
  { ch: 4, term: "Structured Data", def: "Information organized in predefined formats (e.g., tables, spreadsheets)." },
  { ch: 4, term: "Unstructured Data", def: "Data without predefined formats, such as emails, videos, or social media." },
  { ch: 4, term: "Data Warehouse", def: "A centralized repository optimized for analytics and reporting." },
  { ch: 4, term: "Data Lake", def: "A storage system holding raw data in its native format until needed." },
  { ch: 4, term: "ETL (Extract, Transform, Load)", def: "The process of extracting data, cleaning and formatting it, and loading it into target systems." },
  { ch: 4, term: "Business Analytics", def: "The use of statistical and computational methods to turn data into insights for decision-making." },
  { ch: 4, term: "Descriptive / Predictive / Prescriptive Analytics", def: "Types of analytics that explain past performance, forecast future outcomes, and recommend actions." },
  { ch: 4, term: "Data Visualization", def: "The use of charts, dashboards, and visual tools to communicate insights effectively." },
  // Chapter 5
  { ch: 5, term: "Automation", def: "The use of technology to perform tasks with minimal human intervention, improving efficiency and reducing errors." },
  { ch: 5, term: "Task Automation", def: "The automation of specific, repetitive activities such as data entry or invoice generation." },
  { ch: 5, term: "Process Automation", def: "Streamlining entire workflows across departments or systems." },
  { ch: 5, term: "Robotic Process Automation (RPA)", def: "Software bots that mimic human actions to complete rules-based tasks." },
  { ch: 5, term: "Workflow Automation", def: "Tools that design, execute, and monitor automated business processes." },
  { ch: 5, term: "Augmentation", def: "Using automation to enhance human work, allowing humans and machines to collaborate." },
  { ch: 5, term: "Business Process Management (BPM)", def: "A structured approach to analyzing, designing, and optimizing processes." },
  { ch: 5, term: "Low-Code/No-Code Platforms", def: "Tools enabling non-technical users to build automated workflows with drag-and-drop interfaces." },
  { ch: 5, term: "Chatbots", def: "Automated conversational tools that handle customer or employee interactions." },
  { ch: 5, term: "Return on Automation (ROA)", def: "A measure of the value created by automation relative to implementation costs." },
  // Chapter 6
  { ch: 6, term: "Artificial Intelligence (AI)", def: "Computer systems capable of performing tasks that require human-like intelligence, such as learning and decision-making." },
  { ch: 6, term: "Machine Learning (ML)", def: "A subset of AI where algorithms learn patterns from data to improve over time." },
  { ch: 6, term: "Deep Learning", def: "An advanced form of ML using layered neural networks for tasks like image recognition and natural language processing." },
  { ch: 6, term: "Generative AI", def: "AI that produces new content (text, images, code) based on patterns learned from data." },
  { ch: 6, term: "Natural Language Processing (NLP)", def: "AI technology that interprets and generates human language, enabling chatbots, translation, and sentiment analysis." },
  { ch: 6, term: "Computer Vision", def: "AI that enables machines to interpret and analyze visual data such as images and video." },
  { ch: 6, term: "Chatbots (AI)", def: "AI conversational agents used for customer service and support." },
  { ch: 6, term: "Predictive Analytics", def: "Using AI/ML to forecast trends and outcomes from historical data." },
  { ch: 6, term: "AI Governance", def: "Policies and frameworks guiding responsible AI adoption within organizations." },
  { ch: 6, term: "Human-in-the-Loop", def: "AI system design that incorporates human judgment and oversight at critical decision points." },
  // Chapter 7
  { ch: 7, term: "Technology Evaluation Framework", def: "A structured approach for assessing technologies based on functionality, cost, risks, and alignment with business goals." },
  { ch: 7, term: "Total Cost of Ownership (TCO)", def: "The full cost of acquiring, implementing, and maintaining a technology solution across its lifecycle." },
  { ch: 7, term: "Return on Investment (ROI)", def: "A financial metric comparing the benefits of a technology investment with its costs." },
  { ch: 7, term: "Request for Proposal (RFP)", def: "A formal document to solicit vendor proposals outlining requirements and evaluation criteria." },
  { ch: 7, term: "Service Level Agreement (SLA)", def: "A contract defining performance expectations, uptime, and support commitments with a vendor." },
  { ch: 7, term: "Software Development Lifecycle (SDLC)", def: "The structured process of planning, building, testing, and deploying software." },
  { ch: 7, term: "Agile Methodology", def: "An iterative development method emphasizing flexibility, collaboration, and rapid delivery." },
  { ch: 7, term: "Waterfall Methodology", def: "A sequential approach to development with distinct, completed phases." },
  { ch: 7, term: "Minimum Viable Product (MVP)", def: "A functional version of a product with essential features to validate assumptions with users." },
  { ch: 7, term: "Change Management", def: "A structured approach to preparing people and organizations for adopting new technologies." }
];

/* Pairs that are too close to use as "wrong" answers for each other */
const MIS_TOO_CLOSE = [
  ["Chatbots", "Chatbots (AI)"], ["Chatbots", "Natural Language Processing (NLP)"], ["Chatbots (AI)", "Natural Language Processing (NLP)"],
  ["Predictive Analytics", "Descriptive / Predictive / Prescriptive Analytics"],
  ["Business Analytics", "Business Intelligence (BI)"], ["Business Analytics", "Descriptive / Predictive / Prescriptive Analytics"],
  ["Artificial Intelligence (AI)", "Machine Learning (ML)"], ["Machine Learning (ML)", "Deep Learning"],
  ["Hardware", "Processing Unit (CPU/GPU)"], ["Software", "Application Software"], ["Software", "Operating System (OS)"], ["Software", "Middleware"],
  ["Automation", "Task Automation"], ["Automation", "Process Automation"], ["Process Automation", "Workflow Automation"],
  ["Augmentation", "Human-in-the-Loop"], ["Return on Automation (ROA)", "Return on Investment (ROI)"],
  ["Database", "Database Management System (DBMS)"], ["Cloud Computing", "Software as a Service (SaaS)"],
  ["Cloud Computing", "Platform as a Service (PaaS)"], ["Cloud Computing", "Infrastructure as a Service (IaaS)"],
  ["Software Development Lifecycle (SDLC)", "Agile Methodology"], ["Software Development Lifecycle (SDLC)", "Waterfall Methodology"],
  ["Data Governance", "AI Governance"]
];
function misTooClose(a, b) {
  return MIS_TOO_CLOSE.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
}
function misTerm(name) { return MIS_TERMS.find(t => t.term === name); }
function misShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Score history (saved in this browser) so I can see if I'm improving */
function misHistory(key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; } }
function misSaveResult(key, result) {
  const h = misHistory(key);
  h.push(result);
  try { localStorage.setItem(key, JSON.stringify(h.slice(-30))); } catch (e) {}
}
