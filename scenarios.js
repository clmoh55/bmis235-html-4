/* ===========================================================
   scenarios.js — Tool 2: "What's It Called?"
   Real situations -> pick the textbook term. After each answer it
   shows the textbook definition word for word and why it fits.
   Rule for the wrong options: never a term that could also fairly
   describe the situation (so there's only one right answer).
   =========================================================== */
const SCENARIOS = [
  // Chapter 1
  { a: "Information System (IS)", s: "A hospital's nurses, its check-in steps, its patient records, and the software they all use work together to run daily care and help doctors make decisions.", o: ["Digital Ecosystem", "Business Process", "Middleware"], why: "It's people + processes + data + technology working together, which is exactly the four parts of an information system." },
  { a: "Transaction Processing System (TPS)", s: "Every time a cashier scans an item and the customer pays, the sale is captured and recorded instantly.", o: ["Business Intelligence (BI)", "Enterprise System (ERP)", "Data Warehouse"], why: "Capturing everyday transactions like sales as they happen is the job of a TPS." },
  { a: "Enterprise System (ERP)", s: "One company-wide platform runs finance, HR, and the supply chain from the same data, so payroll and inventory never disagree.", o: ["Transaction Processing System (TPS)", "Middleware", "Digital Infrastructure"], why: "Integrating finance, HR, supply chain, and other functions across the whole organization is what an ERP does." },
  { a: "Business Intelligence (BI)", s: "Leadership uses reporting tools to analyze sales data and decide which stores to expand.", o: ["Transaction Processing System (TPS)", "Data Governance", "Process Automation"], why: "Analyzing data to give insights that support decisions is BI." },
  { a: "Competitive Advantage", s: "A shoe company's custom-fit app is something rivals can't easily copy, so it keeps winning customers from them.", o: ["Digital Transformation", "Systems Thinking", "Return on Investment (ROI)"], why: "Outperforming rivals through a unique capability enabled by IS is a competitive advantage." },
  { a: "Digital Transformation", s: "A 100-year-old bank rebuilds its whole business around a mobile app, changing how customers open accounts, borrow, and get help.", o: ["Digitization", "Virtualization", "Competitive Advantage"], why: "It reshapes the business model and the customer experience, not just converting paper to digital (that would be digitization)." },
  { a: "Data Governance", s: "A company writes rules for who can see customer data, how it's kept accurate, and how it may be used ethically.", o: ["AI Governance", "Business Process Management (BPM)", "Change Management"], why: "Policies for data accuracy, security, and ethical use are data governance. (AI governance is about adopting AI responsibly, not data in general.)" },
  { a: "Systems Thinking", s: "Before swapping the warehouse software, a manager maps how the change will ripple into shipping, billing, and customer service.", o: ["Business Process Management (BPM)", "Change Management", "Business Process"], why: "Looking at how functions and technologies interact as one larger system is systems thinking." },
  { a: "Digital Ecosystem", s: "An app store, the phone maker, payment partners, and thousands of outside developers all depend on each other to do business.", o: ["Information System (IS)", "Wide Area Network (WAN)", "Middleware"], why: "An interconnected network of technologies, partners, and platforms is a digital ecosystem." },
  { a: "Business Process", s: "On base, there's a set series of steps to receive, inspect, log, and store every incoming shipment.", o: ["Workflow Automation", "Transaction Processing System (TPS)", "Software Development Lifecycle (SDLC)"], why: "A structured set of activities that produces a product or service is a business process (nothing here is automated yet)." },
  // Chapter 2
  { a: "Digitization", s: "A law office scans decades of paper case files into searchable PDFs.", o: ["Digital Transformation", "ETL (Extract, Transform, Load)", "Data Lake"], why: "Converting analog information (paper) into a digital format is digitization." },
  { a: "Middleware", s: "Software sits between the old inventory system and the new online store so they can pass orders back and forth.", o: ["Operating System (OS)", "Application Software", "Digital Ecosystem"], why: "Software that connects different applications so they can communicate is middleware." },
  { a: "Virtualization", s: "One powerful physical server runs five separate virtual computers, each with its own operating system.", o: ["Cloud Computing", "Edge Computing", "Storage"], why: "Running multiple operating systems on one physical machine is virtualization." },
  { a: "Operating System (OS)", s: "macOS manages your laptop's memory and processor and gives Chrome and Word a platform to run on.", o: ["Application Software", "Middleware", "Hardware"], why: "System software that manages hardware and provides the platform for applications is the OS." },
  { a: "Application Software", s: "A sales team uses Excel and a CRM program to track customers and deals.", o: ["Operating System (OS)", "Middleware", "Hardware"], why: "Programs built for specific business tasks, from productivity tools to CRM, are application software." },
  { a: "Processing Unit (CPU/GPU)", s: "The chip doing the heavy math while an AI model trains on millions of images.", o: ["Storage", "Operating System (OS)", "Bandwidth"], why: "The 'brain' that executes instructions and powers performance is the processing unit." },
  { a: "Storage", s: "SSDs and cloud drives keep seven years of company records available for long-term use.", o: ["Processing Unit (CPU/GPU)", "Bandwidth", "Middleware"], why: "Devices like SSDs and cloud storage that retain data long-term are storage." },
  { a: "Digital Infrastructure", s: "All of a company's hardware, software, and networks, taken together as the foundation it runs on.", o: ["Digital Ecosystem", "Infrastructure as a Service (IaaS)", "Business Process"], why: "The combined foundation of hardware, software, and networks is digital infrastructure." },
  // Chapter 3
  { a: "Local Area Network (LAN)", s: "The Wi-Fi and cables connecting every computer and printer inside one office building.", o: ["Wide Area Network (WAN)", "Virtual Private Network (VPN)", "Edge Computing"], why: "A private, high-speed network in a limited area like an office is a LAN." },
  { a: "Wide Area Network (WAN)", s: "A company links its offices in Spokane, Phoenix, and Las Vegas into one network.", o: ["Local Area Network (LAN)", "Virtual Private Network (VPN)", "Edge Computing"], why: "A network spanning large distances that links multiple LANs is a WAN." },
  { a: "Virtual Private Network (VPN)", s: "Working from a coffee shop, you connect through an encrypted tunnel to reach your company's private files safely.", o: ["Local Area Network (LAN)", "Wide Area Network (WAN)", "Software as a Service (SaaS)"], why: "An encrypted tunnel that secures data over a public network is a VPN." },
  { a: "Bandwidth", s: "Uploading a big video takes forever because the connection can only move so much data per second.", o: ["Latency", "Storage", "Edge Computing"], why: "The maximum rate of data transfer is bandwidth. (Latency is delay, not capacity.)" },
  { a: "Latency", s: "On a video call, your words reach the other person about a second late.", o: ["Bandwidth", "Edge Computing", "Wide Area Network (WAN)"], why: "The time delay in transmitting data is latency." },
  { a: "Software as a Service (SaaS)", s: "Your school pays a subscription for Canvas, and everyone just logs in through a browser with nothing to install.", o: ["Platform as a Service (PaaS)", "Infrastructure as a Service (IaaS)", "Middleware"], why: "A cloud-delivered application accessed by subscription is SaaS." },
  { a: "Platform as a Service (PaaS)", s: "You deploy your website from GitHub to Cloudflare Pages without setting up or managing any servers yourself.", o: ["Software as a Service (SaaS)", "Infrastructure as a Service (IaaS)", "Virtualization"], why: "A cloud platform that lets developers build and deploy apps without managing infrastructure is PaaS." },
  { a: "Infrastructure as a Service (IaaS)", s: "A startup rents virtual servers and storage from AWS and configures everything on them itself.", o: ["Platform as a Service (PaaS)", "Software as a Service (SaaS)", "Edge Computing"], why: "Renting virtualized computing resources like servers and storage is IaaS." },
  { a: "Cloud Computing", s: "Instead of buying its own servers, a company gets computing power, storage, and apps delivered over the internet.", o: ["Edge Computing", "Local Area Network (LAN)", "Virtualization"], why: "Delivering computing resources over the internet is cloud computing." },
  { a: "Edge Computing", s: "A security camera analyzes its own footage right on the device instead of sending everything to a faraway data center, so alerts come faster.", o: ["Cloud Computing", "Bandwidth", "Local Area Network (LAN)"], why: "Processing data close to its source to cut latency is edge computing." },
  // Chapter 4
  { a: "Unstructured Data", s: "A case file full of witness emails, voicemails, and photos.", o: ["Structured Data", "Data Warehouse", "Database Management System (DBMS)"], why: "Data with no predefined format, like emails and media, is unstructured." },
  { a: "Structured Data", s: "A spreadsheet of shipments with columns for date, weight, and destination.", o: ["Unstructured Data", "Data Lake", "Digitization"], why: "Information organized in a predefined format like a table is structured data." },
  { a: "Data Warehouse", s: "A central store of cleaned-up sales data from every store, built for reports and analytics.", o: ["Data Lake", "Database Management System (DBMS)", "Storage"], why: "A centralized repository optimized for analytics and reporting is a data warehouse." },
  { a: "Data Lake", s: "A company dumps raw sensor logs, images, and files in their original formats to sort out later.", o: ["Data Warehouse", "Database", "Structured Data"], why: "Raw data kept in its native format until needed is a data lake." },
  { a: "ETL (Extract, Transform, Load)", s: "Pull orders from three systems, fix the date formats and duplicates, then load them into the warehouse.", o: ["Digitization", "Data Governance", "Middleware"], why: "Extract, clean and format (transform), then load into the target system: that's ETL." },
  { a: "Database Management System (DBMS)", s: "Software like MySQL that creates, retrieves, and manages the company's database.", o: ["Database", "Operating System (OS)", "Data Warehouse"], why: "Software that manages databases and handles creating and retrieving data is a DBMS." },
  { a: "Data Visualization", s: "You build a Tableau dashboard with charts so leaders can see trends at a glance.", o: ["ETL (Extract, Transform, Load)", "Data Lake", "Database Management System (DBMS)"], why: "Using charts and dashboards to communicate insights is data visualization." },
  // Chapter 5
  { a: "Robotic Process Automation (RPA)", s: "A software bot logs into a vendor website, copies invoice numbers, and types them into the accounting system, clicking just like a person would.", o: ["Chatbots", "Low-Code/No-Code Platforms", "Middleware"], why: "Software bots that mimic human actions to finish rules-based tasks are RPA." },
  { a: "Low-Code/No-Code Platforms", s: "You build an automation in Zapier by dragging and dropping steps, without writing any code.", o: ["Robotic Process Automation (RPA)", "Middleware", "Software Development Lifecycle (SDLC)"], why: "Tools that let non-technical users build automated workflows with drag-and-drop are low-code/no-code platforms." },
  { a: "Workflow Automation", s: "A new row in a Google Sheet automatically triggers a Gmail message and a Google Calendar event, and you can watch each run's history.", o: ["Robotic Process Automation (RPA)", "Chatbots", "ETL (Extract, Transform, Load)"], why: "Tools that design, execute, and monitor automated business processes are workflow automation." },
  { a: "Task Automation", s: "Monthly invoices now generate themselves instead of being typed up by hand.", o: ["Business Process Management (BPM)", "Augmentation", "Change Management"], why: "Automating one specific, repetitive activity like invoice generation is task automation." },
  { a: "Process Automation", s: "A new hire's paperwork now flows automatically from HR to IT to payroll, across all three departments' systems.", o: ["Task Automation", "Enterprise System (ERP)", "Augmentation"], why: "Streamlining an entire workflow across departments is process automation (more than one single task)." },
  { a: "Augmentation", s: "Software flags the unusual shipments so the logistics analyst can spend their time on the tricky ones: people and machines each doing what they're best at.", o: ["Robotic Process Automation (RPA)", "Task Automation", "Chatbots"], why: "Using automation to enhance human work so humans and machines collaborate is augmentation." },
  { a: "Business Process Management (BPM)", s: "A team maps every step of the returns process, finds the bottlenecks, and redesigns it.", o: ["Process Automation", "Systems Thinking", "Change Management"], why: "A structured approach to analyzing, designing, and optimizing processes is BPM." },
  { a: "Return on Automation (ROA)", s: "After a year, the company compares the value its bots created against what it cost to set them up.", o: ["Total Cost of Ownership (TCO)", "Business Process Management (BPM)", "Service Level Agreement (SLA)"], why: "Value created by automation relative to implementation cost is ROA." },
  { a: "Chatbots", s: "A pop-up on the company's website answers employee and customer questions about the return policy around the clock.", o: ["Robotic Process Automation (RPA)", "Middleware", "Computer Vision"], why: "Automated conversational tools that handle customer or employee interactions are chatbots." },
  // Chapter 6
  { a: "Machine Learning (ML)", s: "An email spam filter keeps getting better as it learns patterns from more messages marked as spam.", o: ["Generative AI", "Robotic Process Automation (RPA)", "Computer Vision"], why: "Algorithms that learn patterns from data and improve over time are machine learning." },
  { a: "Deep Learning", s: "A system uses many stacked layers of neural networks to learn from huge amounts of examples.", o: ["Robotic Process Automation (RPA)", "Business Intelligence (BI)", "Edge Computing"], why: "ML that uses layered neural networks is deep learning." },
  { a: "Generative AI", s: "You describe the website you want, and Claude writes brand-new code for it.", o: ["Robotic Process Automation (RPA)", "Computer Vision", "Business Intelligence (BI)"], why: "AI that produces new content like text, images, or code is generative AI." },
  { a: "Natural Language Processing (NLP)", s: "A tool reads thousands of customer reviews and tags each one as positive or negative.", o: ["Computer Vision", "Robotic Process Automation (RPA)", "Data Visualization"], why: "Interpreting human language, like sentiment analysis, is NLP." },
  { a: "Computer Vision", s: "Cameras on the production line inspect every product and spot cracks in the images.", o: ["Natural Language Processing (NLP)", "Robotic Process Automation (RPA)", "ETL (Extract, Transform, Load)"], why: "AI that interprets images and video is computer vision." },
  { a: "AI Governance", s: "A company writes rules for which AI tools employees may use and how AI output must be reviewed before it's used.", o: ["Data Governance", "Change Management", "Robotic Process Automation (RPA)"], why: "Policies and frameworks for responsible AI adoption are AI governance." },
  { a: "Human-in-the-Loop", s: "An AI ranks which cases look most important, but an attorney must review and approve before anything is filed.", o: ["AI Governance", "Robotic Process Automation (RPA)", "Chatbots"], why: "Designing the AI so a human's judgment is required at critical decision points is human-in-the-loop." },
  { a: "Predictive Analytics", s: "AI looks at three years of past sales to forecast which products will sell out next month.", o: ["Data Visualization", "Generative AI", "Computer Vision"], why: "Using AI/ML to forecast outcomes from historical data is predictive analytics." },
  // Chapter 7
  { a: "Total Cost of Ownership (TCO)", s: "Before buying software, you add up not just the price but training, upgrades, and support for the next five years.", o: ["Return on Investment (ROI)", "Service Level Agreement (SLA)", "Request for Proposal (RFP)"], why: "The full cost to acquire, implement, and maintain across the lifecycle is TCO." },
  { a: "Return on Investment (ROI)", s: "A year after launch, you compare what the new system earned and saved against what it cost.", o: ["Total Cost of Ownership (TCO)", "Service Level Agreement (SLA)", "Request for Proposal (RFP)"], why: "Comparing an investment's benefits with its costs is ROI." },
  { a: "Request for Proposal (RFP)", s: "The Air Force sends vendors a formal document listing its requirements and explaining how bids will be judged.", o: ["Service Level Agreement (SLA)", "Minimum Viable Product (MVP)", "Total Cost of Ownership (TCO)"], why: "A formal document asking vendors for proposals, with requirements and evaluation criteria, is an RFP." },
  { a: "Service Level Agreement (SLA)", s: "The vendor's contract promises 99.9% uptime and a one-hour response to any outage.", o: ["Request for Proposal (RFP)", "Total Cost of Ownership (TCO)", "Change Management"], why: "A contract defining performance, uptime, and support commitments is an SLA." },
  { a: "Software Development Lifecycle (SDLC)", s: "Building the new app goes in stages: plan it, build it, test it, then deploy it.", o: ["Business Process Management (BPM)", "Change Management", "Minimum Viable Product (MVP)"], why: "The structured process of planning, building, testing, and deploying software is the SDLC." },
  { a: "Agile Methodology", s: "You build your class website in short rounds: show it, get feedback, change it, repeat.", o: ["Waterfall Methodology", "Request for Proposal (RFP)", "Business Process Management (BPM)"], why: "Iterative development that stays flexible and delivers quickly is Agile." },
  { a: "Waterfall Methodology", s: "Each phase of the project has to be completely finished and signed off before the next one can start.", o: ["Agile Methodology", "Minimum Viable Product (MVP)", "Change Management"], why: "A sequential approach with distinct, completed phases is Waterfall." },
  { a: "Minimum Viable Product (MVP)", s: "A startup launches a bare-bones version of its app with only the must-have features to see if people actually want it.", o: ["Agile Methodology", "Request for Proposal (RFP)", "Waterfall Methodology"], why: "A functional version with essential features, used to test assumptions with users, is an MVP." },
  { a: "Change Management", s: "Before the new system goes live, leaders explain why it matters, train everyone, and help staff adjust.", o: ["Business Process Management (BPM)", "Software Development Lifecycle (SDLC)", "AI Governance"], why: "Preparing people and the organization to adopt a new technology is change management." },
  { a: "Technology Evaluation Framework", s: "You score three vendors' products on features, cost, risk, and how well each fits the company's goals.", o: ["Service Level Agreement (SLA)", "Minimum Viable Product (MVP)", "Change Management"], why: "A structured way to assess technologies on functionality, cost, risk, and goal alignment is a technology evaluation framework." }
];

(function () {
  const $ = id => document.getElementById(id);
  const HISTORY_KEY = "mis-scenarios";
  let chapters = new Set(Object.keys(MIS_CHAPTERS).map(Number));
  let roundLen = 10, queue = [], total = 0, right = 0, n = 0, current = null, answered = false, missed = [];
  const chOf = s => misTerm(s.a).ch;

  function drawChips() {
    const box = $("chapter-chips"); box.innerHTML = "";
    Object.entries(MIS_CHAPTERS).forEach(([k, name]) => {
      const b = document.createElement("button");
      b.className = "chip" + (chapters.has(+k) ? " on" : ""); b.textContent = "Ch " + k; b.title = name;
      b.addEventListener("click", () => {
        if (chapters.has(+k) && chapters.size === 1) return;
        chapters.has(+k) ? chapters.delete(+k) : chapters.add(+k);
        drawChips(); start();
      });
      box.appendChild(b);
    });
    const all = document.createElement("button");
    all.className = "chip all"; all.textContent = "All";
    all.addEventListener("click", () => { chapters = new Set(Object.keys(MIS_CHAPTERS).map(Number)); drawChips(); start(); });
    box.appendChild(all);
  }
  $("len-seg").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    $("len-seg").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    roundLen = +b.dataset.len; start();
  }));

  function start() {
    const p = misShuffle(SCENARIOS.filter(s => chapters.has(chOf(s))));
    queue = roundLen ? p.slice(0, roundLen) : p;
    total = queue.length; right = 0; n = 0; missed = [];
    $("result-box").classList.add("hidden-box"); $("play-box").classList.remove("hidden-box");
    next();
  }
  function next() {
    if (!queue.length) return finish();
    current = queue.shift(); answered = false; n++;
    $("sc-count").textContent = "Situation " + n + " of " + total;
    $("sc-score").textContent = right + " right so far";
    $("sc-text").textContent = current.s;
    $("sc-feedback").innerHTML = ""; $("sc-feedback").className = "quiz-feedback";
    $("sc-next").disabled = true;
    const box = $("sc-opts"); box.innerHTML = "";
    misShuffle([current.a, ...current.o]).forEach(t => {
      const b = document.createElement("button");
      b.className = "opt"; b.textContent = t;
      b.addEventListener("click", () => answer(b, t));
      box.appendChild(b);
    });
  }
  function answer(btn, t) {
    if (answered) return;
    answered = true;
    const ok = t === current.a, def = misTerm(current.a);
    $("sc-opts").querySelectorAll(".opt").forEach(b => { b.disabled = true; if (b.textContent === current.a) b.classList.add("right"); });
    if (ok) right++; else { btn.classList.add("wrong"); missed.push(current); }
    $("sc-feedback").className = "quiz-feedback " + (ok ? "good" : "bad");
    $("sc-feedback").innerHTML = (ok ? "✅ Yes, it's " : "❌ It's ") + "<b>" + current.a + "</b> (Ch " + def.ch + ")." +
      "<span class='why'>💡 " + current.why + "</span>" +
      "<span class='book'>📘 Textbook: “" + def.def + "”</span>" +
      (ok ? "" : "<span class='book'>You picked <b>" + t + "</b>: “" + misTerm(t).def + "”</span>");
    $("sc-score").textContent = right + " right so far";
    $("sc-next").disabled = false; $("sc-next").focus();
  }
  $("sc-next").addEventListener("click", next);

  function finish() {
    $("play-box").classList.add("hidden-box");
    const pct = Math.round(right / total * 100);
    misSaveResult(HISTORY_KEY, { when: new Date().toISOString(), chapters: [...chapters].sort().join(","), right, total });
    const box = $("result-box"); box.classList.remove("hidden-box");
    box.innerHTML = "<h2>" + (pct >= 90 ? "🏆" : pct >= 70 ? "👍" : "💪") + " " + right + " / " + total + " (" + pct + "%)</h2>" +
      (missed.length ? "<p class='tool-lead'>Situations to look at again:</p><ul class='miss-list'>" +
        missed.map(m => "<li>" + m.s + " → <b>" + m.a + "</b></li>").join("") + "</ul>" : "<p class='tool-lead'>Perfect round!</p>") +
      "<p><button class='btn' id='again'>New round</button> <a class='btn ghost' href='terms.html'>Review in the Term Trainer</a></p>";
    $("again").addEventListener("click", start);
    drawHistory();
  }
  function drawHistory() {
    const h = misHistory(HISTORY_KEY);
    if (!h.length) { $("history").innerHTML = "<p class='empty'>No rounds yet. Finish one and your score shows up here.</p>"; return; }
    $("history").innerHTML = "<table class='hist'><tr><th>When</th><th>Chapters</th><th>Score</th></tr>" +
      h.slice().reverse().slice(0, 10).map(r => {
        const pct = Math.round(r.right / r.total * 100);
        return "<tr><td>" + new Date(r.when).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) +
          "</td><td>" + r.chapters + "</td><td><span class='bar'><span style='width:" + pct + "%'></span></span> " + r.right + "/" + r.total + " (" + pct + "%)</td></tr>";
      }).join("") + "</table>";
  }

  drawChips(); drawHistory(); start();
})();
