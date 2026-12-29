import type { ICoursePage } from "@/utils/interfaces"

/**
 * Starting content for each course page, by slug. Whatever an admin saves under
 * Admin → Courses replaces it. A new course without content still gets a page: empty parts are left out.
 */

const LAPTOP = "A laptop or computer and a steady internet connection."
const ENGLISH = "Basic English reading, for lessons and tools."
const FINAL = "Your final project, from your own proposal"

export const COURSE_PAGES: Record<string, ICoursePage> = {
  "ai-development-course": {
    outcome: "Build AI products that businesses can trust with real customers.",
    intro:
      "Calling an AI model is the easy part. You learn what comes after: giving it the right knowledge, letting it take action safely, testing its answers, and running it at a cost that makes sense.",
    projects: [
      { title: "Customer support agent platform", description: "A business uploads its documents. The agent answers customers with sources, and hands over to a person when it isn't sure.", art: "support" },
      { title: "Voice receptionist", description: "Listens, speaks, checks a calendar and books the appointment while the customer is still talking.", art: "voice" },
      { title: "Invoice processing pipeline", description: "Reads invoices in any layout, pulls out the numbers, and sends the doubtful ones to a person for review.", art: "review" },
      { title: "Demand forecasting service", description: "A model trained on sales history, served through an API that other systems can call.", art: "forecast" },
      { title: "AI quality monitor", description: "Tracks answers, cost and speed for a live AI product, and warns you when quality drops.", art: "monitor" },
    ],
    modules: [
      { title: "Python for AI work", topics: ["Python from the first line", "Files, APIs and errors", "Object-oriented code", "Browser automation with Playwright"], project: "A data collector that runs by itself" },
      { title: "Data and machine learning", topics: ["NumPy and Pandas", "Charts that explain", "Training and testing with Scikit-learn", "Serving a model"], project: "Demand forecasting service" },
      { title: "Building with language models", topics: ["OpenAI and Claude APIs", "Prompts and structured output", "Reading documents and images", "Human review"], project: "Invoice processing pipeline" },
      { title: "Knowledge and agents", topics: ["Search with Pinecone and ChromaDB", "LangChain and LlamaIndex", "Tools, memory and limits", "Handing over to a person"], project: "Customer support agent platform" },
      { title: "Voice, testing and safety", topics: ["Speech in and out", "Testing AI answers", "Cost, speed and privacy", "Blocking misuse"], project: "Voice receptionist and AI quality monitor" },
      { title: "Production", topics: ["FastAPI and Docker", "Deployment and logs", "Interfaces with Streamlit and Gradio", "Proposal, build and demo"], project: FINAL },
    ],
    audience: ["You want to build AI products, not only use them.", "You're a developer adding AI to your work.", "You've never coded and are ready to start with Python."],
    requirements: [LAPTOP, ENGLISH, "No coding experience. Python starts from the first line.", "Comfort with school-level maths."],
    faqs: [
      { question: "Do I need strong maths for this?", answer: "No. School-level maths is enough to follow the course. Ideas are explained with examples before any formula." },
      { question: "Do I have to pay for AI tools?", answer: "Some services charge for use. Ask us which accounts you'll need and what they cost before you enroll." },
    ],
    finalIdeas: ["An agent that helps a law firm search its old cases", "A tutor that checks handwritten maths homework", "A tool that listens to sales calls and writes the follow-up"],
  },

  "full-stack-web-6-months": {
    outcome: "Build platforms that many businesses can sign up to and use.",
    intro:
      "Not another tutorial site. You build products with accounts, roles, payments and live data, then test, deploy and monitor them the way a software team does.",
    projects: [
      { title: "Booking platform for local businesses", description: "Clinics and salons sign up, get their own page, and take bookings and payments. One codebase, many businesses.", art: "booking" },
      { title: "Learning platform", description: "Courses, video lessons, quizzes, marking and certificates, with separate views for students and teachers.", art: "lms" },
      { title: "Live team workspace", description: "Boards and documents that update for everyone at once, with roles, comments and history.", art: "workspace" },
      { title: "Marketplace with AI search", description: "Sellers list products, buyers describe what they want in their own words, and every order is tracked.", art: "market" },
    ],
    modules: [
      { title: "Modern web foundations", topics: ["HTML and CSS that fit any screen", "JavaScript and TypeScript", "Git, branches and pull requests"], project: "A fast, accessible product site" },
      { title: "React and Next.js", topics: ["Components, state and forms", "Server rendering", "Loading, empty and error states"], project: "Learning platform, front end" },
      { title: "Backends and data", topics: ["Node.js and Express", "MongoDB design", "Login, roles and permissions", "File and video uploads"], project: "Learning platform, complete" },
      { title: "Platforms", topics: ["Many businesses in one system", "Payments in test mode", "Emails and reminders", "Admin dashboards"], project: "Booking platform for local businesses" },
      { title: "Live data and AI", topics: ["Real-time updates", "Python and FastAPI services", "AI search and assistants"], project: "Live team workspace and marketplace" },
      { title: "Production", topics: ["Automated tests", "Deployment on Vercel and Railway", "Monitoring and security", "Proposal, build and demo"], project: FINAL },
    ],
    audience: ["You want to build complete products, not only pages.", "You're a student preparing for a developer role.", "You have a product idea and want to build it yourself."],
    requirements: [LAPTOP, ENGLISH, "No coding experience.", "Time to practise between classes. This is a full six months."],
    faqs: [
      { question: "Should I take this or Frontend Web Development?", answer: "Choose Frontend if you want to focus on what people see and finish in four months. Choose Full Stack if you also want to build the server, database and payments behind it." },
    ],
    finalIdeas: ["A platform where tutors run paid classes", "A maintenance system for apartment buildings", "An ordering system shared by several restaurants"],
  },

  "frontend-web-development": {
    outcome: "Build interfaces that feel as good as the products you admire.",
    intro:
      "Four months on the part people see and touch. You build the hard, modern parts: live dashboards, AI chat, fast stores, and components a whole team can reuse.",
    projects: [
      { title: "Live analytics dashboard", description: "Charts that update as data arrives, with filters, dark mode, and layouts that work on a phone.", art: "analytics" },
      { title: "AI chat interface", description: "Answers that appear as they're written, with sources, retries and a stop button. The parts most demos skip.", art: "stream" },
      { title: "High-speed storefront", description: "Instant search, smooth filters and a checkout, built to stay fast on slow mobile data.", art: "store" },
      { title: "Component library", description: "Buttons, forms and dialogs with documentation, keyboard support and tests, ready for a team.", art: "system" },
    ],
    modules: [
      { title: "HTML, CSS and design sense", topics: ["Meaningful HTML", "Grid, Flexbox and Tailwind CSS", "Motion with a purpose", "Accessibility from day one"], project: "A product launch page" },
      { title: "JavaScript and TypeScript", topics: ["Functions, data and events", "Working with live APIs", "Types that catch mistakes", "Git and GitHub"], project: "A real-time data widget" },
      { title: "React in depth", topics: ["State and data loading", "Forms and validation", "Charts", "Testing components"], project: "Component library and analytics dashboard" },
      { title: "Next.js and production", topics: ["Server rendering and speed", "Streaming AI answers", "Measuring real visitors", "Proposal, build and demo"], project: `High-speed storefront, AI chat, then ${FINAL.toLowerCase()}` },
    ],
    audience: ["You care about how things look, feel and respond.", "You're starting from zero and want modern work to show.", "You design already and want to build your own designs."],
    requirements: [LAPTOP, ENGLISH, "No coding experience."],
    faqs: [
      { question: "Is four months enough?", answer: "It's enough to build and launch serious front-end projects with guidance, if you practise between classes. You'll keep improving with every project after that." },
    ],
    finalIdeas: ["A property search with a live map", "A trip planner with an AI assistant", "A music practice app with a visual timeline"],
  },

  "wordpress-wix-shopify-3-months": {
    outcome: "Build sites that take orders, bookings and members.",
    intro:
      "A brochure site is easy to make and easy to ignore. You build sites that do a job for a business: sell, book, teach and follow up, without writing code.",
    projects: [
      { title: "Brand store on Shopify", description: "Bundles, reviews, delivery rules and automatic emails that bring shoppers back.", art: "store" },
      { title: "Booking site on WordPress", description: "Services, live availability, deposits and WhatsApp reminders for a clinic or salon.", art: "booking" },
      { title: "Membership site", description: "Paid lessons and downloads that only members can open.", art: "members" },
      { title: "Portfolio on Wix", description: "Case studies run from a content library, so adding new work takes minutes.", art: "website" },
    ],
    modules: [
      { title: "Planning, design and Wix", topics: ["What the business needs first", "Pages that lead to one action", "Content collections", "AI for drafts and images"], project: "Portfolio on Wix" },
      { title: "WordPress for business", topics: ["Hosting and setup", "Elementor", "Bookings and memberships", "Speed, backups and safety"], project: "Booking site and membership site" },
      { title: "Shopify and client work", topics: ["Products, bundles and shipping", "Automatic emails", "Reading store numbers", "Proposal, build and handover"], project: `Brand store, then ${FINAL.toLowerCase()}` },
    ],
    audience: ["You want to build sites for clients without learning to code.", "You run a business and want a site that earns its place.", "You want a skill you can start using within months."],
    requirements: [LAPTOP, ENGLISH, "No coding, at any point."],
    faqs: [
      { question: "Will I have to pay for hosting or a Shopify plan?", answer: "Some tools charge once a site goes live, such as hosting, a domain or a Shopify plan. Ask us what you'll need and what it costs before you enroll." },
    ],
    finalIdeas: ["A store for a local craft maker", "A site where a gym sells plans and classes", "A course site for a cooking teacher"],
  },

  "wordpress-with-ai": {
    outcome: "Build WordPress sites that sell, book and answer, with AI beside you.",
    intro:
      "Twelve weeks on one tool, done properly. AI helps you plan, write and fix code. You stay in charge of what the business needs and whether the result is right.",
    projects: [
      { title: "Store with an AI product guide", description: "A WooCommerce store where a visitor says what they need and gets a sensible suggestion.", art: "stream" },
      { title: "Booking site for a service business", description: "Live availability, deposits and WhatsApp reminders.", art: "booking" },
      { title: "Membership learning site", description: "Lessons, quizzes and downloads that only paying members can open.", art: "members" },
      { title: "Your own plugin", description: "A small plugin that solves one real problem, written with AI and checked by you.", art: "plugin" },
    ],
    modules: [
      { title: "Weeks 1 and 2: plan with AI", topics: ["Hosting and WordPress setup", "Turning a business goal into pages", "A brief AI can work from"], project: "A site plan and a live first version" },
      { title: "Weeks 3 and 4: build pages that work", topics: ["Elementor", "AI for text and images", "Phone-first layouts"], project: "Booking site, front end" },
      { title: "Weeks 5 and 6: make it reliable", topics: ["Bookings and deposits", "Speed, backups and security", "Being found on Google and in AI answers"], project: "Booking site for a service business" },
      { title: "Weeks 7 and 8: sell", topics: ["WooCommerce", "Payments and delivery", "Automatic emails"], project: "Store with an AI product guide" },
      { title: "Weeks 9 and 10: go further", topics: ["Memberships", "Writing a plugin with AI", "Testing what AI writes"], project: "Membership site and your own plugin" },
      { title: "Weeks 11 and 12: your project", topics: ["Proposal and scope", "Build with weekly reviews", "Handover, pricing and Upwork profile"], project: FINAL },
    ],
    audience: ["You want to build websites for clients.", "You own a business and want to run your own site.", "You've tried WordPress and got stuck."],
    requirements: [LAPTOP, ENGLISH, "No coding experience."],
    faqs: [
      { question: "Do I need to pay for hosting or AI tools?", answer: "You may need a domain and hosting to put your own site live. Ask us for the current list and cost before you enroll." },
    ],
    finalIdeas: ["A site that takes orders for a home bakery", "A booking site for a physiotherapist", "A members' area for a coaching academy"],
  },

  "digital-marketing": {
    outcome: "Build marketing systems that bring customers and prove it.",
    intro:
      "Posting every day isn't a strategy. You build the full path from first view to first sale, use AI to do more of it, and learn to show what worked in numbers.",
    projects: [
      { title: "Full-funnel launch", description: "An offer, a landing page, Meta ads and WhatsApp follow-up, tracked from the first click to the sale.", art: "funnel" },
      { title: "Search and AI visibility", description: "Get a business found on Google and named in answers from tools like ChatGPT.", art: "aisearch" },
      { title: "Content engine", description: "Turn one long video into a month of short videos, posts and emails, with AI doing the first draft.", art: "content" },
      { title: "Lead follow-up automation", description: "New leads get the right message on email and WhatsApp, and the warm ones reach a person.", art: "flow" },
      { title: "Live results dashboard", description: "Spend, leads and cost per customer in one place, clear enough for the owner to read alone.", art: "analytics" },
    ],
    modules: [
      { title: "Customers and offers", topics: ["Research with AI", "Offers people understand", "Choosing channels"], project: "A one-page growth plan" },
      { title: "Content systems", topics: ["Short video and design with Canva", "Reusing one idea ten ways", "Scheduling in Meta Business Suite"], project: "Content engine" },
      { title: "Search and AI answers", topics: ["Keyword research", "Pages that answer questions", "Search Console", "How AI tools choose sources"], project: "Search and AI visibility" },
      { title: "Paid campaigns", topics: ["Meta, Google and TikTok ads", "Testing creatives", "Budgets and tracking"], project: "Full-funnel launch" },
      { title: "Automation", topics: ["Email and WhatsApp flows", "Leads from LinkedIn", "When a person should step in"], project: "Lead follow-up automation" },
      { title: "Proof and client work", topics: ["Google Analytics", "Dashboards", "Proposal, campaign and report"], project: `Live results dashboard, then ${FINAL.toLowerCase()}` },
    ],
    audience: ["You want to work in marketing or freelance.", "You run a business and want to stop guessing with ads.", "You create content and want it to lead somewhere."],
    requirements: [LAPTOP, ENGLISH, "No marketing experience."],
    faqs: [
      { question: "Do I need my own money for ads?", answer: "Practice doesn't need a large budget, but ad platforms do charge when a campaign runs. Ask us how the current batch handles ad spend before you enroll." },
    ],
    finalIdeas: ["A 30-day launch for a clothing brand", "A lead system for a real estate agent", "A search plan for a dental clinic"],
  },

  "mobile-app-development": {
    outcome: "Build phone apps with live maps, payments, chat and AI.",
    intro:
      "One codebase, both kinds of phone. You build the features people expect from a serious app: it works offline, sends the right notification, and keeps everyone's data safe.",
    projects: [
      { title: "Delivery app with live tracking", description: "Customers order, riders accept, and both watch the same map move.", art: "delivery" },
      { title: "Appointments app", description: "Book, pay a deposit, get a reminder, and reschedule without a phone call.", art: "appointment" },
      { title: "Local marketplace", description: "List an item with photos, chat with the buyer, and agree on a meeting point.", art: "listing" },
      { title: "AI expense tracker", description: "Take a photo of a receipt. The app reads it, sorts it and saves it, even without internet.", art: "receipt" },
    ],
    modules: [
      { title: "JavaScript and TypeScript", topics: ["Language basics", "Data and functions", "Types", "Git and GitHub"], project: "The logic behind your first app" },
      { title: "React Native and Expo", topics: ["Screens and navigation", "Forms", "Saving data on the phone", "Designing for thumbs"], project: "Appointments app, first version" },
      { title: "Accounts and live data", topics: ["Firebase login and roles", "Real-time data", "Notifications", "Security rules"], project: "Appointments app, complete" },
      { title: "Camera, chat and AI", topics: ["Photos and uploads", "Chat", "Reading images with AI", "Working offline"], project: "Local marketplace and AI expense tracker" },
      { title: "Maps and money", topics: ["Location and live maps", "Payments in test mode", "Two apps, one backend"], project: "Delivery app with live tracking" },
      { title: "Release", topics: ["Testing on real phones", "Crash reports", "Google Play and App Store steps", "Proposal, build and demo"], project: FINAL },
    ],
    audience: ["You have an app idea and want to build it yourself.", "You know some web development and want to add mobile.", "You're starting from zero and like phones more than websites."],
    requirements: [LAPTOP, ENGLISH, "A phone to test on, Android or iPhone.", "No coding experience."],
    faqs: [
      { question: "Do I need a Mac or an iPhone?", answer: "No. You can build and test on a Windows laptop and an Android phone. Publishing to Apple's App Store needs a paid Apple developer account." },
      { question: "Are store accounts included in the fee?", answer: "No. Google and Apple charge developers directly for their store accounts. You only need one if you decide to publish." },
    ],
    finalIdeas: ["A school van tracker for parents", "A blood donor network for one city", "A field app for home repair teams"],
  },

  "ui-uix-graphic-design": {
    outcome: "Design products and brands that hold up in the real world.",
    intro:
      "Pretty screens are the start. You design full flows, test them with people, and hand over files a developer can build from. Brand and graphic design run through all of it.",
    projects: [
      { title: "Mobile banking app", description: "Send money, handle mistakes and build trust, tested with real people of different ages.", art: "bank" },
      { title: "AI assistant experience", description: "Design what happens when AI is thinking, unsure or wrong, not only when it's right.", art: "stream" },
      { title: "Design system", description: "Colours, type and components for light and dark, documented for developers.", art: "system" },
      { title: "SaaS dashboard redesign", description: "Take a crowded screen and make the next step obvious.", art: "analytics" },
      { title: "Brand identity for a real business", description: "Logo, colours, voice, social templates and packaging that belong together.", art: "brand" },
    ],
    modules: [
      { title: "Seeing like a designer", topics: ["Layout, type and colour", "Photoshop and Illustrator", "Using AI for ideas, not answers"], project: "A visual direction for one brand" },
      { title: "Brand and graphic design", topics: ["Logos and systems", "Social and packaging", "Files for print and screen"], project: "Brand identity for a real business" },
      { title: "Product design in Figma", topics: ["User flows", "Auto layout and variables", "Accessibility", "Designing for AI features"], project: "Mobile banking app and AI assistant" },
      { title: "Systems, testing and handover", topics: ["Design systems", "Testing with people", "Working with developers", "Proposal, design and presentation"], project: `Design system, dashboard redesign, then ${FINAL.toLowerCase()}` },
    ],
    audience: ["You notice when something looks or works wrong.", "You're a developer who wants to design better.", "You want creative work you can do from anywhere."],
    requirements: [LAPTOP, ENGLISH, "No drawing skills.", "No design experience."],
    faqs: [
      { question: "Do I need to buy Adobe software?", answer: "Figma and Canva have free plans. Photoshop and Illustrator are paid. Ask us what the current batch uses before you buy anything." },
      { question: "Is this UI/UX or graphic design?", answer: "Both. The first half covers visual and brand design, the second half covers apps and websites. They share the same foundations." },
    ],
    finalIdeas: ["A hospital app for older patients", "A full rebrand of a neighbourhood café", "A budgeting app for students"],
  },

  "software-engineering": {
    outcome: "One year to design, build and run software at a professional level.",
    intro:
      "Our longest course. You build platforms across web, mobile and server, then learn what keeps them running: tests, automation, monitoring and clear decisions.",
    projects: [
      { title: "Subscription platform", description: "Companies sign up, invite their team, choose a plan and manage billing. The structure behind most business software.", art: "saas" },
      { title: "Delivery system", description: "A customer app, a rider app and a control room, all on one backend with live tracking.", art: "delivery" },
      { title: "Live collaboration tool", description: "Several people edit the same page at once, and nobody loses work.", art: "workspace" },
      { title: "AI document service", description: "A FastAPI service that reads files in the background and gives other apps clean data.", art: "review" },
      { title: "Release pipeline", description: "Every change is tested, deployed and watched automatically, with a safe way back.", art: "pipeline" },
    ],
    modules: [
      { title: "Months 1 and 2: foundations", topics: ["HTML and CSS", "JavaScript and TypeScript", "Git and code review"], project: "A production-quality product site" },
      { title: "Months 3 and 4: front end", topics: ["React and Next.js", "Data, forms and state", "Testing the interface"], project: "Subscription platform, front end" },
      { title: "Months 5 and 6: platforms with Node.js", topics: ["Express and MongoDB", "Teams, roles and billing in test mode", "Real-time updates"], project: "Subscription platform and collaboration tool" },
      { title: "Months 7 and 8: Python and AI services", topics: ["FastAPI", "Background jobs", "AI in production", "Automated tests"], project: "AI document service" },
      { title: "Months 9 and 10: mobile", topics: ["React Native", "Maps and notifications", "One backend, many apps"], project: "Delivery system" },
      { title: "Months 11 and 12: operations and your project", topics: ["Automated releases", "Monitoring and security", "System design and interviews", "Proposal, build and demo"], project: `Release pipeline, then ${FINAL.toLowerCase()}` },
    ],
    audience: ["You want a software career and can give it a year.", "You're at university and want serious work beside your degree.", "You'd rather know the whole system than one part of it."],
    requirements: [LAPTOP, ENGLISH, "No coding experience.", "A year of steady practice."],
    faqs: [
      { question: "How is this different from Full Stack Web Development?", answer: "Full Stack takes six months and covers web platforms. This course takes a year and adds mobile apps, AI services, automated releases and system design." },
    ],
    finalIdeas: ["A clinic network with web, mobile and lab reports", "A stock system for a chain of pharmacies", "A platform for managing construction sites"],
  },

  "business-development": {
    outcome: "Build a system that finds clients, not a list that goes stale.",
    intro:
      "One month on the skill most freelancers skip: getting the work. You set up research, outreach, proposals and follow-up so they run every week, with AI doing the heavy lifting.",
    projects: [
      { title: "AI-researched client pipeline", description: "Real companies, scored by fit, each with a reason to write to them this week.", art: "crm" },
      { title: "Outreach system", description: "Email, LinkedIn and Upwork messages with timed follow-ups, improved by what gets replies.", art: "flow" },
      { title: "Proposal and pricing kit", description: "A proposal you can adapt in an hour, with three clear options and one next step.", art: "proposal" },
    ],
    modules: [
      { title: "Week 1: choose and research", topics: ["Picking a market", "Researching companies with AI", "Scoring fit"], project: "AI-researched client pipeline" },
      { title: "Week 2: start conversations", topics: ["Messages worth answering", "Follow-ups that respect people", "Upwork profile and bids"], project: "Outreach system" },
      { title: "Week 3: propose", topics: ["Framing the problem", "Pricing with options", "Asking for a decision"], project: "Proposal and pricing kit" },
      { title: "Week 4: pitch", topics: ["Discovery calls", "Answering objections", "A live pitch with feedback"], project: "Your own client plan, pitched live" },
    ],
    audience: ["You have a skill and need clients.", "You're starting an agency.", "You're finishing one of our other courses."],
    requirements: [LAPTOP, ENGLISH, "Something to sell: a skill, a service or a product."],
    faqs: [
      { question: "Will I get clients during the course?", answer: "We can't promise that. You will contact real prospects and get feedback on every message, proposal and pitch." },
    ],
    finalIdeas: ["A client plan for your own freelance service", "A launch plan for a small agency", "A partnership plan for a local business"],
  },
}
