/**
 * Articles that ship with the website. Ones written in Admin → Articles are shown together with these,
 * and an admin article with the same slug replaces the one here.
 */
export type ArticleTopic = "AI" | "Careers" | "Building" | "WordPress"

export type SiteArticle = {
  slug: string
  title: string
  excerpt: string
  topic: ArticleTopic
  /** Drawing used as the cover (see project-art.tsx). */
  art: string
  publishedAt: string
  /** The course this article leads to. */
  course?: { slug: string; label: string }
  content: string
}

const FULL_STACK = { slug: "full-stack-web-6-months", label: "Full Stack Web Development" }
const AI = { slug: "ai-development-course", label: "AI Development" }

export const SITE_ARTICLES: SiteArticle[] = [
  {
    slug: "what-to-learn-in-2027",
    title: "What to learn in 2027: stop collecting tools, go deep in one thing",
    excerpt: "The old roadmap was a long list of technologies. AI knows that list better than anyone. What it can't replace is someone who really understands one area.",
    topic: "Careers",
    art: "depth",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: FULL_STACK,
    content: `
<p>You have probably seen the roadmap. A tall picture with sixty boxes: HTML, CSS, JavaScript, three frameworks, four databases, two clouds. Tick them all and you are ready.</p>
<p>That picture made sense when knowing the syntax was the hard part. Today an AI assistant can write the syntax for every box on it. So a person who knows a little of everything is now competing with a tool that knows a little of everything, works all night and costs less.</p>
<h2>What still has value</h2>
<p>Ask an AI for a login page and you get one in seconds. Now ask yourself: is the password stored safely? What happens when someone tries ten thousand passwords? What does a person see when their account is locked? The code can be perfect and the answer can still be wrong.</p>
<p>The person who can answer those questions is worth more than before, because there is now far more code that needs somebody to judge it. That person did not get there by ticking boxes. They stayed with one area long enough to see it break.</p>
<h2>Pick a problem, not a tool</h2>
<p>Tools change every year. Problems last. Instead of "I'm learning React", try one of these:</p>
<ul>
<li>I make interfaces that stay fast on a cheap phone.</li>
<li>I build systems that take payments and never lose an order.</li>
<li>I make AI give answers a business can stand behind.</li>
<li>I help small shops sell online and keep their customers.</li>
</ul>
<p>Each of these will use different tools in five years. Each will still need someone.</p>
<h2>A plan for the year</h2>
<ol>
<li><strong>Months 1 to 3: foundations.</strong> One language, how the web works, how data is stored. Slow is fine here. Everything later rests on it.</li>
<li><strong>Months 4 to 8: one area.</strong> Build the same kind of thing three times. The first will be messy. The third will teach you why the first was.</li>
<li><strong>Months 9 to 12: real users.</strong> Give it to ten people. Fix what they complain about. This is where most learning happens, and where most people never go.</li>
</ol>
<h2>How to know you're going deep</h2>
<p>You start having opinions you can defend. You can say why a popular approach is wrong for a certain case. You read an AI's answer and notice the part it left out. When something breaks, you have a guess before you open a search page.</p>
<p>That's the skill. It doesn't fit in a box on a roadmap, and it's the reason our courses are built around a few serious projects instead of many small ones.</p>`,
  },
  {
    slug: "simple-projects-dont-teach-you-anymore",
    title: "The to-do app is over: why simple projects stopped teaching you",
    excerpt: "Weather apps and to-do lists were good practice once. Now they prove nothing, and they skip every hard part of the job.",
    topic: "Building",
    art: "saas",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: FULL_STACK,
    content: `
<p>For ten years every beginner built the same three things: a to-do list, a weather app and a calculator. There was a good reason. They were small, and finishing something feels great.</p>
<p>Two things have changed. An AI can now produce all three in a minute, so they no longer show that you can do anything. And worse, they were always missing the parts of the work that are actually difficult.</p>
<h2>What a to-do list never asks you</h2>
<p>It has one user, and that user is you. So it never asks:</p>
<ul>
<li>Who is allowed to see this, and who isn't?</li>
<li>What happens when two people change the same thing at once?</li>
<li>What if the payment succeeds but the internet drops before we save it?</li>
<li>How will I know it's broken before a customer tells me?</li>
<li>What will this look like with fifty thousand rows instead of five?</li>
</ul>
<p>These aren't advanced topics for later. They are the job. You can finish twenty small projects without meeting one of them.</p>
<h2>Platforms teach differently</h2>
<p>Take a booking platform for local businesses. A salon signs up and gets its own page. A customer picks a time and pays a deposit. The owner sees the day's bookings. A reminder goes out in the evening.</p>
<p>It sounds like a bigger project, but the size isn't the point. It has <strong>different people who want different things</strong>. The moment you have an owner, a member of staff and a customer, you need roles. Once money is involved, you need to be careful about failure. When another salon joins, you must be certain it can never see the first one's customers.</p>
<p>Nobody has to lecture you about permissions. You need them by Tuesday.</p>
<h2>"But I'm a beginner"</h2>
<p>Then build the same platform in layers. Week one is a page that shows times. Next you can pick one. Next it remembers. Next you need to log in. Every layer works before you add another, and every layer has a reason to exist.</p>
<p>That's much better than ten finished toys, because you live with your own decisions. When week eight is painful because of something you did in week two, you learn it for life.</p>
<h2>How we do it</h2>
<p>Our courses are built on projects like this: learning platforms, live workspaces, delivery apps with tracking, AI agents that answer real customers. A mentor marks each stage and writes down what to fix. Then, for the final project, you bring your own idea.</p>
<p>If you already have a to-do app in your portfolio, don't delete it. Give it a second user, and see what breaks.</p>`,
  },
  {
    slug: "ai-agents-in-2027",
    title: "AI agents in 2027: what they do well, and where they still need you",
    excerpt: "An agent doesn't only answer. It takes steps. That makes it useful, and it makes mistakes more expensive. Here is a clear way to think about both.",
    topic: "AI",
    art: "support",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: AI,
    content: `
<p>A chatbot tells you the shop closes at nine. An agent checks the stock, holds the item, and sends you the address. The difference is one word: action.</p>
<p>That's why businesses are interested, and why building agents well has become a skill of its own.</p>
<h2>What an agent is made of</h2>
<p>Take away the marketing and there are four parts:</p>
<ul>
<li><strong>A model</strong> that reads and decides.</li>
<li><strong>Knowledge</strong> it can look things up in, such as your prices and policies.</li>
<li><strong>Tools</strong> it is allowed to use, such as a calendar or an order system.</li>
<li><strong>Limits</strong> on what it may do alone.</li>
</ul>
<p>Beginners spend their time on the first part. Professionals spend it on the last three.</p>
<h2>Where agents earn their place</h2>
<p>They do well when the task repeats, the information exists in writing, and a mistake can be undone. Answering common questions. Sorting incoming messages. Reading invoices into a spreadsheet. Preparing a first draft. Chasing a lead that went quiet.</p>
<h2>Where they fail</h2>
<p>They fail quietly, which is the dangerous way. An agent rarely says "I'm lost". It gives a confident answer built on an old document. It follows an instruction hidden inside a customer's email. It does step four correctly after getting step two wrong.</p>
<p>So the useful question isn't "is the model smart enough?" It's <strong>"what happens when it's wrong?"</strong></p>
<h2>Four habits of people who build good ones</h2>
<ol>
<li><strong>Show the source.</strong> Every answer says where it came from, so a person can check it.</li>
<li><strong>Give it a way out.</strong> "I'm not sure, let me get someone" is a feature. Build it first.</li>
<li><strong>Ask before anything serious.</strong> Refunds, deletions and messages to customers wait for a human yes.</li>
<li><strong>Test it like software.</strong> Keep a list of real questions with good answers, and run it after every change.</li>
</ol>
<h2>Will agents take the jobs?</h2>
<p>They will take tasks, and some jobs are mostly those tasks. It would be dishonest to say otherwise. At the same time, somebody has to choose what the agent may touch, feed it the right knowledge, notice when it drifts, and talk to the customer it couldn't help. Those people need to understand the business and the technology.</p>
<p>That's the seat worth training for. In our AI course you build a support agent for a real kind of business, and a good part of your mark depends on what it does when it doesn't know.</p>`,
  },
  {
    slug: "ai-engineering-a-clear-path",
    title: "AI engineering, explained without the hype",
    excerpt: "You don't need a PhD, and you can't skip the basics. This is what an AI engineer really does all day, and the order to learn it in.",
    topic: "AI",
    art: "monitor",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: AI,
    content: `
<p>Many people hear "AI engineer" and imagine someone inventing new models. A few people do that. Most AI engineers do something closer to normal software work: they take a model that already exists and make it useful, safe and affordable inside a product.</p>
<h2>A normal week</h2>
<p>A company wants its support answers to be faster. On Monday the engineer reads two hundred old conversations. On Tuesday they discover that the policy document contradicts itself, and get someone to fix it. On Wednesday they build the search. On Thursday they write fifty test questions. On Friday they find that the answers are good but each one costs too much, so they start again on that part.</p>
<p>Notice how little of that was "prompting".</p>
<h2>The order that works</h2>
<ol>
<li><strong>Python and data.</strong> Reading files, calling APIs, cleaning messy information. Not exciting, and used every day.</li>
<li><strong>How models learn.</strong> Train a small one yourself. You will never again believe that a model "knows" something.</li>
<li><strong>Language models through an API.</strong> Clear instructions, structured output, and handling the times it refuses or fails.</li>
<li><strong>Giving it knowledge.</strong> Search over documents so answers come from facts and not from memory.</li>
<li><strong>Letting it act.</strong> Tools, permissions, and a human in the loop.</li>
<li><strong>Running it.</strong> Testing, cost, speed, privacy, and noticing when quality drops.</li>
</ol>
<p>People who jump straight to step five build impressive demos. They then can't explain why it gave a wrong answer yesterday.</p>
<h2>The skill nobody advertises</h2>
<p>It's evaluation: deciding whether an answer is good, and proving it. If you change one line and things "seem better", you don't know anything. If you change one line and 41 of 50 tests pass instead of 34, you're an engineer.</p>
<h2>Do you need maths?</h2>
<p>School-level maths is enough to start and to build real products. If you later want to work on the models themselves, you'll need much more, and by then you'll know whether you want to.</p>
<h2>Start this week</h2>
<p>Take ten questions people often ask you at work or in class. Write the best answer to each. Now try to get an AI to match them, using only information you give it. Count how many it gets right. You've just done the most important part of the job.</p>`,
  },
  {
    slug: "wordpress-in-2027",
    title: "WordPress in 2027: what AI changed, and what it didn't",
    excerpt: "AI can build a page in a minute. Clients still can't get what they need from it. That gap is where a WordPress developer now works.",
    topic: "WordPress",
    art: "plugin",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: { slug: "wordpress-wix-shopify-3-months", label: "WordPress, Wix and Shopify" },
    content: `
<p>Every few years someone announces that WordPress is finished. Then a bakery needs a website, and somebody builds it in WordPress.</p>
<p>AI has changed the work, though, and pretending it hasn't will leave you behind.</p>
<h2>What got easier</h2>
<ul>
<li>First drafts of text, in the right tone and length.</li>
<li>Layout ideas, and images to fill a gap until the real photos arrive.</li>
<li>Small pieces of code: a custom field, a changed checkout, a tiny plugin.</li>
<li>Finding out why something broke.</li>
</ul>
<p>If your whole service was "I'll install a theme and fill it in", this is bad news. Your client can now do that on a Sunday.</p>
<h2>What didn't change</h2>
<p>The client still says "I want a modern website" when they mean "my phone has stopped ringing". Someone has to hear the difference.</p>
<p>Someone has to know that a clinic needs bookings before it needs a blog. That a store with twelve products needs better photos, not more filters. That the site is slow because of the seven plugins added last year. That a backup nobody has tested isn't a backup.</p>
<h2>What clients pay for now</h2>
<p>Not pages. Results they can feel:</p>
<ul>
<li>A booking site where patients choose a time and pay a deposit.</li>
<li>A store that reminds people about the basket they left.</li>
<li>A members' area where a teacher sells lessons.</li>
<li>A site that answers common questions at midnight, and passes the difficult ones on.</li>
</ul>
<h2>Using AI like a professional</h2>
<ol>
<li><strong>Brief it properly.</strong> Tell it who the customer is, what they should do on the page, and what they're worried about.</li>
<li><strong>Edit hard.</strong> Remove anything that could appear on a competitor's site.</li>
<li><strong>Read the code.</strong> You don't have to write it from zero. You do have to know what it touches, and test it on a copy first.</li>
<li><strong>Never invent.</strong> No made-up reviews, numbers or awards. The client's name is on that page.</li>
</ol>
<h2>Is it still a good skill to learn?</h2>
<p>Yes, if you learn the business side with it. The tool takes weeks. Understanding what a shop owner needs takes longer, and that's the part they'll come back to you for.</p>
<p>We're starting a three-month WordPress with AI course in January, built around exactly this. The details are on our <a href="/news/wordpress-with-ai-january-2027">news page</a>.</p>`,
  },
  {
    slug: "learn-with-ai-without-losing-the-skill",
    title: "How to learn with AI without letting it learn for you",
    excerpt: "Used one way, AI is the best tutor you've ever had. Used another way, you finish the course and can't do anything alone. The difference is small and easy to miss.",
    topic: "Careers",
    art: "stream",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: FULL_STACK,
    content: `
<p>Two students get the same assignment. Both use AI. Both hand in working code. A month later one of them can build the next thing and the other is stuck on the first line.</p>
<p>The tool isn't the difference. The order is.</p>
<h2>Struggle first, then ask</h2>
<p>Give yourself twenty minutes alone with the problem. Write something, even if it's wrong. Your mind needs a wrong answer to compare the right one with. If the answer arrives before the question has bothered you, it leaves just as quickly.</p>
<h2>Better questions</h2>
<p>"Write a login page" gives you a login page. These give you the skill:</p>
<ul>
<li>"Here is my attempt. Don't fix it. Ask me questions until I see the problem."</li>
<li>"Give me two ways to do this, and tell me when each one is a bad idea."</li>
<li>"Explain this line as if I'd have to teach it tomorrow."</li>
<li>"What did I forget?"</li>
</ul>
<p>The last one is worth using every day.</p>
<h2>The empty file test</h2>
<p>Once a week, open an empty file with no AI and rebuild something small from the last few days. It will be uncomfortable. The parts you can't do are exactly what to study next. No test we could set for you is more honest.</p>
<h2>Use it fully when the lesson is something else</h2>
<p>You don't have to do everything by hand forever. If you're learning how payments work, let AI write the page styling. Be strict about the thing you're learning today, and relaxed about the rest.</p>
<h2>Why a person still helps</h2>
<p>An AI is polite. It rarely says "this works, but nobody could maintain it", or "you've used the same trick three times because you're avoiding the other one". A mentor who has seen your last five projects will. That's why every project at TechOn Skills is marked by a person, with notes on what to fix, even though the students use AI while they build.</p>
<p>Want to feel what marking teaches you? <a href="/about#mark">Mark a student's page yourself</a>. It takes one minute.</p>`,
  },
  {
    slug: "getting-found-when-people-ask-ai",
    title: "Getting found when people ask AI instead of searching",
    excerpt: "More customers now ask an assistant for one good answer instead of reading ten links. Here is what a small business can do about it, without tricks.",
    topic: "AI",
    art: "aisearch",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: { slug: "digital-marketing", label: "Digital Marketing" },
    content: `
<p>Think of the last time you asked an AI assistant to recommend something. You probably got two or three names, and you probably didn't scroll any further.</p>
<p>For a business, that's a new kind of shelf, and it's a very short one.</p>
<h2>How a name gets there</h2>
<p>Nobody outside these companies knows every detail, and anyone who sells you a secret formula is guessing. What we can say is simple. Assistants lean on information they can find, read and check. When several places say the same clear thing about you, you are easier to recommend.</p>
<h2>What to do this month</h2>
<ol>
<li><strong>Say what you do in one plain sentence.</strong> "Dental clinic in Gulberg, open until 10 pm, with fixed prices." Put it on your home page in real text, not inside a picture.</li>
<li><strong>Answer real questions.</strong> Write down ten things customers ask on WhatsApp. Give each a clear, complete answer on your site.</li>
<li><strong>Be the same everywhere.</strong> The same name, address, phone and hours on your site, Google Business Profile and social pages. If they disagree, nobody trusts any of them.</li>
<li><strong>Earn honest reviews.</strong> Ask happy customers to describe what you helped with. Details help the next customer, whoever is reading.</li>
<li><strong>Show your prices, or how they work.</strong> A page that avoids the main question isn't a good source for anyone.</li>
</ol>
<h2>What to stop doing</h2>
<p>Stop publishing forty thin pages that say the same thing for forty areas. Stop buying reviews. Stop letting AI fill your blog with text you haven't read. If it could sit on any competitor's site, it gives nobody a reason to choose you.</p>
<h2>Is normal search dead?</h2>
<p>No. People still search, and the work above helps there too. Good answers, clear facts and a real reputation have always been the honest way to be found. The change is that shortcuts now pay even less.</p>
<h2>How to check</h2>
<p>Once a month, ask three assistants the questions your customers would ask. Write down who gets named and what is said about you. If something is wrong, find the page it came from and fix that page. It's a small habit that most of your competitors don't have.</p>`,
  },
  {
    slug: "your-first-production-app",
    title: "It works on my laptop: what \"production\" really means",
    excerpt: "The distance between a working demo and something people can depend on is bigger than it looks. Here is the checklist we wish every beginner had.",
    topic: "Building",
    art: "pipeline",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: { slug: "software-engineering", label: "Software Engineering" },
    content: `
<p>The demo went well. You clicked the right buttons in the right order and everyone nodded. Then a friend opened it on an old phone, pressed the button twice, and now there are two orders and no way to cancel either.</p>
<p>Welcome to production: the place where people do things you didn't plan for.</p>
<h2>The checklist</h2>
<h3>People</h3>
<ul>
<li>Can someone see data that isn't theirs by changing a number in the address bar?</li>
<li>What does a new user see before there is any data?</li>
<li>Can it be used with only a keyboard, or by someone who needs larger text?</li>
</ul>
<h3>Failure</h3>
<ul>
<li>What happens when the internet drops halfway?</li>
<li>What happens when a button is pressed twice?</li>
<li>Does the error message tell the person what to do next?</li>
</ul>
<h3>Safety</h3>
<ul>
<li>Are your keys and passwords outside the code?</li>
<li>Is everything checked on the server, not only in the browser?</li>
<li>Have you restored a backup, at least once, to prove it works?</li>
</ul>
<h3>Knowing</h3>
<ul>
<li>Will you find out it's broken before your users tell you?</li>
<li>Can you go back to yesterday's version in five minutes?</li>
</ul>
<h2>You don't need everything on day one</h2>
<p>If ten friends use it, you don't need a system built for ten million. You do need to not lose their data. Choose the few questions where a mistake would really hurt someone and answer those first.</p>
<h2>The habit behind the list</h2>
<p>Beginners ask "does it work?" Professionals ask "how will it fail?" You can practise that question on anything, including apps you use every day. Next time one shows you a helpful message at a bad moment, remember that somebody imagined that moment in advance.</p>
<h2>Where to learn it</h2>
<p>You can't learn this from a small exercise, because a small exercise has nothing to lose. You learn it by running something with users. That's why the projects in our courses have accounts, roles and data that matter, and why the last weeks are about deployment, monitoring and going back safely, not one more feature.</p>`,
  },
  {
    slug: "how-software-work-is-changing",
    title: "The work moved: how AI is reshaping what a developer does",
    excerpt: "Typing code was never the whole job. Now it's an even smaller part of it. What grows in its place is good news, if you prepare.",
    topic: "Careers",
    art: "workspace",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: AI,
    content: `
<p>Ask a senior developer how much of the week they spend typing code. The honest answer has always been "less than you think". The rest goes to understanding what people need, choosing between options, reading other people's work, and finding out why something failed.</p>
<p>AI has made the typing faster. It has made the rest more important.</p>
<h2>What shrinks</h2>
<ul>
<li>Writing the same form for the fiftieth time.</li>
<li>Translating a clear description into code.</li>
<li>Looking up how a function works.</li>
</ul>
<h2>What grows</h2>
<ul>
<li><strong>Describing the problem well.</strong> A vague request now produces the wrong thing very quickly.</li>
<li><strong>Reviewing.</strong> There is more code than ever, and somebody has to say yes to it.</li>
<li><strong>Design of the whole.</strong> Which parts exist, what they may know about each other, and what happens when one is down.</li>
<li><strong>Taste.</strong> Knowing when something is finished, and what to leave out.</li>
</ul>
<h2>The problem for beginners</h2>
<p>There is an uncomfortable side. The simple tasks that companies used to give to juniors are the ones AI does best. The first step of the ladder has moved up.</p>
<p>The answer isn't to give up or to wait. It's to arrive having already done the second step: a product with users, decisions you can explain, and proof that you can judge work and not only produce it.</p>
<h2>What to show an employer</h2>
<p>Not a list of technologies. Show one thing you built and be ready for these:</p>
<ol>
<li>Who uses it, and how do you know they need it?</li>
<li>What did you decide not to build?</li>
<li>What broke, and how did you find out?</li>
<li>Which part did AI write, and how did you check it?</li>
</ol>
<p>Someone who answers those four calmly will stand out in any room.</p>
<h2>How we've changed our teaching</h2>
<p>Students use AI from the start, in the open. In return we ask for more: bigger projects, a mentor's review of each one, and a final project that begins with a written proposal. You have to say what you'll build, for whom, and why, before you write a line. Of everything in the course, that page may be the part most like the job.</p>`,
  },
  {
    slug: "from-proposal-to-final-mark",
    title: "One page before one line of code: how our final projects work",
    excerpt: "Students bring their own idea, argue for it on one page, cut it down with an instructor, and only then build. Here is why we do it that way.",
    topic: "Building",
    art: "proposal",
    publishedAt: "2026-12-30T05:00:00.000Z",
    course: FULL_STACK,
    content: `
<p>We could hand out final projects. It would be easier to mark, and everyone would finish at the same time. They would also have thirty copies of the same app in thirty portfolios.</p>
<p>So the last project in each course starts with an empty page and a question: what do you want to build, and who is it for?</p>
<h2>The proposal</h2>
<p>One page. Four parts:</p>
<ol>
<li><strong>Who it's for.</strong> Real people you could speak to this week. "Everyone" isn't an answer.</li>
<li><strong>The problem.</strong> What do they do today, and what does it cost them in time, money or patience?</li>
<li><strong>Version 1.</strong> The smallest thing that would honestly help.</li>
<li><strong>How you'll know it worked.</strong> One sign you could check.</li>
</ol>
<h2>The conversation</h2>
<p>Then an instructor reads it with you. Most first proposals have the same weakness: they describe a company, not a project. A delivery app with payments, chat, ratings, maps and an AI assistant, in four weeks.</p>
<p>The review is about cutting. What could you remove and still help the person on line one? It can feel like losing something. It's really the most useful skill in the course, because every professional project is short of time.</p>
<h2>The build</h2>
<p>Once the scope is agreed, you build it with regular reviews. You'll be wrong about something. A feature will take three times longer than planned, or a real user will ignore your favourite part. You bring it to the review, change the plan and write down why.</p>
<h2>The presentation</h2>
<p>At the end you show it working, explain two decisions you made and one you regret, and get your final mark. Then it goes on your portfolio, where a company can open it.</p>
<h2>How to choose a good idea</h2>
<ul>
<li>Start with someone you know who does something boring every day.</li>
<li>Prefer a small problem you've seen over a big one you've read about.</li>
<li>If you can't describe it to a relative in two sentences, make it smaller.</li>
<li>Pick something you'd still care about in week four.</li>
</ul>
<p>A tool that saves one shopkeeper an hour a day is a better final project than half a social network. It's also a much better story to tell in an interview.</p>`,
  },
]
