const config = {
  title: "Aditya Raj Chourasiya | Full-Stack Developer & Software Engineer",
  description: {
    long: "Motivated B.Tech CSE (AI) student with hands-on experience in Python, full-stack web development, REST API integration, and SQL. Active Google Developer Groups member with proven leadership and cross-functional collaboration skills.",
    short: "Portfolio of Aditya Raj Chourasiya, B.Tech CSE (AI) student and full-stack developer from Lucknow.",
  },
  keywords: [
    "Aditya Raj Chourasiya",
    "portfolio",
    "full-stack developer",
    "software engineer",
    "Python",
    "React",
    "Next.js",
    "AI/ML",
    "Lucknow",
  ],
  author: "Aditya Raj Chourasiya",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "B.Tech CSE (AI) | Full-Stack Developer",
  email: "chourasiyaadityaraj@gmail.com",
  // set NEXT_PUBLIC_SITE_URL to your deployed domain
  site: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/aditya-raj-chourasiya-2870953b1/",
    github: "https://github.com/ADITYA990-IND",
  },
};
export { config };
