/* All of the text and links on the page. Edit this file to update the site. */

import gradetallyClip from "../assets/gradetally.mp4";
import gradetallyLarge from "../assets/gradetally-large.mp4";
import gradetallyPoster from "../assets/gradetally.webp";
import lumenClip from "../assets/lumen.mp4";
import lumenLarge from "../assets/lumen-large.mp4";
import lumenPoster from "../assets/lumen.webp";
import pbtimerClip from "../assets/pbtimer.mp4";
import pbtimerLarge from "../assets/pbtimer-large.mp4";
import pbtimerPoster from "../assets/pbtimer.webp";

export const profile = {
  name: "Vansh Agarwal",
  intro: "High school sophomore passionate about computer science, building software, and working with AI.",
  email: "agrwlvansh@gmail.com",
  github: "https://github.com/imVansh2010",
  linkedin: "https://www.linkedin.com/in/vansh-agarwal-8baa38431",
};

export const projects = [
  {
    name: "GradeTally",
    summary: "Grade calculator for StudentVUE",
    users: "80+",
    details:
      "I built GradeTally to help students see what a test or assignment would do to their grade. It opens on top of StudentVUE and updates as they type.",
    highlights: [
      "Reads the gradebook right off the page, since StudentVUE's API can't be used anymore. This also keeps everyone's data local.",
      "Works across different schools' versions of StudentVUE",
      "Handles weighted categories, dropped scores, and ungraded assignments",
      "Plain JavaScript with no dependencies, small enough to run from a bookmark",
    ],
    stack: ["JavaScript"],
    site: "https://gradetally.vercel.app",
    code: "https://github.com/imVansh2010/gradetally",
    clip: {
      src: gradetallyClip,
      /* A sharper copy for the pop-up. */
      large: gradetallyLarge,
      poster: gradetallyPoster,
      description: "A final exam being added in GradeTally, which moves the projected grade from 88.06% to 89.93%",
    },
  },
  {
    name: "Lumen",
    summary: "AI literacy game for middle schoolers",
    details:
      "I turned the AI course from Tech of Tomorrow, a youth nonprofit, into a browser game. A city's AI learned from bad data and cut the power, and players train a robot to fix it.",
    highlights: [
      "132 interactive rounds on how AI learns, fact-checking, prompting, and online safety",
      "Hands-on activities, like building a spam filter",
      "A city generated entirely in code with three.js and custom shaders",
      "Accounts and cloud saves through Supabase, with rules that limit players to their own data",
    ],
    stack: ["React", "TypeScript", "three.js", "Supabase"],
    site: "https://totlumen.vercel.app",
    code: "https://github.com/imVansh2010/lumen",
    clip: {
      src: lumenClip,
      large: lumenLarge,
      poster: lumenPoster,
      description:
        "A round of Lumen where the player sets how much each clue counts until an AI sorts all six gems correctly",
    },
  },
  {
    name: "pbtimer",
    summary: "Speedcubing timer and solve analyzer",
    tag: "Machine learning",
    details:
      "pbtimer started as a simple timer for practicing. I'm now adding a camera and computer vision to show cubers where they lose time in a solve.",
    highlights: [
      "Records 3×3 solves and lets you mark each stage, then points out what cost the most time",
      "In development: two PyTorch models that find the cube and read its stickers, to mark the stages automatically",
      "95% of stickers read correctly in early tests on a recording kept out of training, up from 25%",
      "Scrambles for 2×2, 3×3, and 4×4, plus averages, personal bests, and progress charts",
    ],
    stack: ["React", "TypeScript", "PyTorch"],
    site: "https://pbtimer.vercel.app",
    code: "https://github.com/imVansh2010/pbtimer",
    clip: {
      src: pbtimerClip,
      large: pbtimerLarge,
      poster: pbtimerPoster,
      description: "A solve being timed in pbtimer, then added to the session stats",
    },
  },
];

export const scores = [
  { label: "GPA", value: "3.98" },
  { label: "SAT", value: "1460", detail: "760 math, 700 reading" },
];

/* Leave out the score for a class that isn't finished. */
export const aps = [
  { name: "AP Computer Science Principles", score: 5 },
  { name: "AP Physics 1", score: 4 },
  { name: "AP Physics 2" },
  { name: "AP Computer Science A" },
];

/* Oldest year first. */
export const competitions = [
  {
    name: "DECA",
    about: "Business",
    years: [
      { grade: "9th grade", result: "Top 20 in area", detail: "Retail Merchandising" },
      { grade: "10th grade", result: "Top 5 in area, qualified for state", detail: "Retail Merchandising" },
    ],
  },
  {
    name: "TSA",
    about: "Technology and engineering",
    years: [
      { grade: "9th grade", result: "State", detail: "Video Game Design" },
      { grade: "10th grade", result: "State", detail: "Virtual Reality Simulation" },
    ],
  },
];

export const tutoring = {
  students: 140,
  text: "students helped by the small online group I co-founded",
};

export const hobbies = {
  cubing: {
    title: "Speedcubing",
    text: "It's been a hobby of mine for a few years. I average just under 12 seconds, around the top 6% of World Cube Association competitors.",
  },
  basketball: {
    title: "Basketball",
    text: "Pickup games with friends.",
  },
};

export const facts = [
  { label: "Location", value: "Washington State" },
  { label: "Languages", value: "Python, JavaScript, TypeScript, Java" },
  { label: "Tools", value: "React, Node.js, Tailwind CSS, Supabase, PyTorch, Git" },
];
