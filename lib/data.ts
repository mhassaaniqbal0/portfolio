import bloodDemo from "@/public/shots/blood-demo.png";
import bloodHome from "@/public/shots/blood-home.png";
import shopResults from "@/public/shots/shop-results.png";

export const me = {
  name: "Hassaan Iqbal",
  email: "mhassaaniqbal0@gmail.com",
  whatsapp: "https://wa.me/923095276595",
  github: "https://github.com/mhassaaniqbal0",
  linkedin: "https://www.linkedin.com/in/hassaan-iqbal0",
  cv: "/Hassaan-Iqbal-CV.pdf",
};

export type Slug = "bloodlink" | "shopsmart";

export const projects = [
  {
    slug: "bloodlink" as Slug,
    name: "BloodLink",
    kind: "Personal project",
    line: "Matches an urgent blood request with nearby donors who can actually give",
    url: "https://bloodlink-beta-mauve.vercel.app",
    code: "https://github.com/mhassaaniqbal0/bloodlink",
    shot: bloodDemo,
    shotAlt: "BloodLink dashboard showing a critical B+ request at PIMS, Islamabad, with one of two donors on the way",
    home: bloodHome,
    homeAlt: "BloodLink home page with a map of donors around a hospital",
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL and PostGIS", "Prisma", "Socket.IO"],
    facts: [
      ["Finds the closest first", "Searches 5 km around the hospital, then widens to 10 and 25 km only if it needs more donors."],
      ["Updates as it happens", "The request changes on screen the moment a donor accepts, and push alerts reach donors with the site closed."],
      ["Keeps donors private", "Exact locations stay hidden. A phone number is shared only after that donor says yes."],
    ],
    tryIt: "Choose “Try the demo” on the home page. You get a private copy with made-up donors, no account needed.",
    problem:
      "In Pakistan, families often look for blood by posting in WhatsApp groups. The message reaches the wrong people, donors who gave last month get asked again, and some requests get twenty replies while others get none.",
    steps: [
      ["Filter by who can help", "A B+ request goes only to O−, O+, B− and B+ donors aged 18 to 60 who haven’t given blood in the last 90 days."],
      ["Widen the search", "PostGIS looks within 5 km, then 10, then 25, and stops as soon as enough donors are found."],
      ["Alert and count", "Donors tap “I’m going”. The request shows how many units are covered and closes itself when it is full."],
    ],
    hard: {
      title: "Two donors, one unit left",
      body: [
        "If two donors accept the last unit in the same second, a simple check lets both through. One of them then crosses the city for nothing.",
        "So accepting a request locks its row in PostgreSQL first, using SELECT … FOR UPDATE inside a transaction. The second donor waits a moment, reads the new count and is told the request is covered. End-to-end tests run against the same API that serves the site.",
      ],
    },
    next: "Regular donors for thalassemia patients, scheduled ahead of each transfusion instead of searched for in an emergency.",
  },
  {
    slug: "shopsmart" as Slug,
    name: "ShopSmart",
    kind: "Final year project",
    line: "Shows what two Pakistani stores charge for the same product, side by side",
    url: "https://shopsmart-pk.vercel.app",
    code: "https://github.com/mhassaaniqbal0/Shopsmart",
    shot: shopResults,
    shotAlt: "ShopSmart results for iPhone 15, with the lower price from iShopping marked with a tag",
    home: shopResults,
    homeAlt: "ShopSmart search results for iPhone 15, comparing iShopping and Shophive",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO"],
    facts: [
      ["Uses real prices", "Each search asks Shophive and iShopping for what they charge right now, and keeps the price history."],
      ["Matches strictly", "Model, storage, condition and part number must agree before two listings count as one product."],
      ["Works as a full product", "Accounts with Google sign-in, shareable wishlists, a community feed and a wholesale section."],
    ],
    tryIt: "Search for “iPhone 15”, then tick “In both stores only”.",
    problem:
      "The same phone can cost very different amounts in two Pakistani stores, and each store writes its title differently. Checking by hand means several tabs, and it is easy to compare a used phone with a new one.",
    steps: [
      ["Ask both stores", "The API searches Shophive and iShopping together and turns their answers into one format."],
      ["Read the title", "It pulls out the model, storage, condition and part number, and ignores words like “official warranty”."],
      ["Group and compare", "Listings that agree become one row, with the lower price marked."],
    ],
    hard: {
      title: "A wrong match is worse than a missed one",
      body: [
        "If two listings are the same phone and the site misses it, you see two rows. If it joins a 128GB phone with a 256GB one, it tells you something false about price.",
        "I made the matching strict on purpose. Numbers and words like Pro or Max must be identical, new and used never mix, and a phone never matches its own case. It finds fewer pairs, and you can trust the ones it shows.",
      ],
    },
    next: "More stores. With two, many products appear in only one of them, so adding a store that allows it helps more than any new feature.",
  },
];

export const experience = [
  {
    role: "Full-stack intern",
    place: "Webrange Solutions, Islamabad",
    dates: "Jul to Oct 2026",
    points: [
      "Built and maintained web apps with Next.js, React, TypeScript and NestJS",
      "Built MCP tools and ChatGPT interface features, including generation workflows and preview links",
      "Worked on sign-in, webhooks and third-party integrations with Firebase, PostgreSQL and Prisma",
    ],
  },
  {
    role: "Intern",
    place: "Zindigi by JS, Islamabad",
    dates: "Jul to Aug 2024",
    points: [
      "Helped build responsive React interfaces and reusable components",
      "Wrote SQL queries and Bash scripts for everyday data work",
      "Spent time with the technical, operations and marketing teams of a digital bank",
    ],
  },
];

export const skills = [
  ["Frontend", "React, Next.js, TypeScript, JavaScript, Tailwind CSS"],
  ["Backend", "Node.js, NestJS, Express, REST APIs, Socket.IO"],
  ["Data", "PostgreSQL, PostGIS, MongoDB, Prisma, Firestore"],
  ["Testing and hosting", "Vitest, end-to-end tests, Vercel, Railway, Neon"],
  ["Integrations", "OAuth, MCP, webhooks, web push"],
];
