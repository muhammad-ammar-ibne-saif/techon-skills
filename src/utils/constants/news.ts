/**
 * News that ships with the website, newest first. Posts from Admin → News are shown together with these.
 * Only announce things that are true today, or say clearly that they are planned.
 */
export type SiteNews = {
  id: string
  tag: "New course" | "Courses" | "Student portal" | "Coming up"
  title: string
  description: string
  publishedAt: string
  link?: { href: string; label: string }
}

export const SITE_NEWS: SiteNews[] = [
  {
    id: "wordpress-with-ai-january-2027",
    tag: "New course",
    title: "WordPress with AI starts on 18 January",
    description: `Our first course of 2027 is a three-month live course on building WordPress sites with AI beside you.

You'll build a store with an AI product guide, a booking site, a membership site and a small plugin of your own. The last weeks are for your own project: you write a proposal, agree the scope with your instructor, and build it.

It starts on Monday, 18 January 2027. The fee is PKR 16,497 for the whole course, paid in full or in 2 installments, and no coding experience is needed. Classes are live online, with recordings on your dashboard.

Message us on WhatsApp to ask a question or keep a seat.`,
    publishedAt: "2026-12-30T06:00:00.000Z",
    link: {
      href: "https://wa.me/923257720992?text=Hi%2C%20I%27m%20interested%20in%20the%20WordPress%20with%20AI%20course.",
      label: "Ask about a seat",
    },
  },
  {
    id: "new-projects-for-2027",
    tag: "Courses",
    title: "Every course has new projects for 2027",
    description: `We've replaced the practice exercises in our courses with projects that work like real products.

Full Stack students build a booking platform, a learning platform and a marketplace with AI search. AI students build a support agent, a voice receptionist and a tool that checks the quality of AI answers. Mobile students build a delivery app with live tracking. Marketing students build a full path from the first ad to the sale.

They're harder than a to-do list, and that's the point. Each one has different kinds of users, data that matters, and a mentor who marks every stage.

Each course page now shows the full project list and the plan, part by part.`,
    publishedAt: "2026-12-30T05:50:00.000Z",
    link: { href: "/courses", label: "See the courses" },
  },
  {
    id: "final-projects-start-with-a-proposal",
    tag: "Courses",
    title: "Your final project now starts with your own proposal",
    description: `The last project in each course is no longer chosen for you.

You write one page: who it's for, the problem, and what version 1 will do. Your instructor reviews it and helps you cut it to something you can finish well. Then you build it with regular reviews and present it for your final mark.

We've written about how it works, and how to pick a good idea, in our articles.`,
    publishedAt: "2026-12-30T05:40:00.000Z",
    link: { href: "/articles/from-proposal-to-final-mark", label: "How final projects work" },
  },
  {
    id: "ai-tools-in-the-student-portal",
    tag: "Student portal",
    title: "A CV for each job, and an AI to practise the interview with",
    description: `The student portal can now help with the part after the course.

Open a job in the portal and AI picks the projects from your portfolio that fit it, writes a summary and makes a CV for that one job. You can edit every word before you send it. It can also draft the note to the company, ask you interview questions for the role, and review your answers.

There's a two-minute video on our home page that follows one student through it.`,
    publishedAt: "2026-12-30T05:30:00.000Z",
    link: { href: "/#portal", label: "Watch the video" },
  },
  {
    id: "certificates-anyone-can-check",
    tag: "Student portal",
    title: "Certificates anyone can check",
    description: `Each TechOn Skills certificate has its own code and QR code. An employer can scan it, or open the link, and see on our website that it's real, which course it's for and the final mark.

If you've finished a course, you'll find yours in the portal under Certificates.`,
    publishedAt: "2026-12-30T05:20:00.000Z",
  },
  {
    id: "what-we-are-working-on",
    tag: "Coming up",
    title: "What we're working on next",
    description: `These are plans, not promises, and we'll announce dates here when they're fixed.

More AI in every course, taught as part of the work and not as a separate chapter. Articles on building, careers and AI. More companies posting jobs in the portal.

Is there a course you would like us to teach? Tell us.`,
    publishedAt: "2026-12-30T05:10:00.000Z",
    link: { href: "/contact", label: "Suggest a course" },
  },
]
