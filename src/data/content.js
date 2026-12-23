/* All of the text and links on the page. Edit this file to update the site. */

import gradetallyClip from "../assets/gradetally.mp4";
import gradetallyPoster from "../assets/gradetally.webp";
import lumenClip from "../assets/lumen.mp4";
import lumenPoster from "../assets/lumen.webp";
import pbtimerClip from "../assets/pbtimer.mp4";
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
      "I built this to help students see what a test or assignment would do to their grade. StudentVUE's API can't be used anymore, so it parses the gradebook that's already open on the page, which also keeps everyone's data local.",
    stack: ["JavaScript"],
    site: "https://gradetally.vercel.app",
    code: "https://github.com/imVansh2010/gradetally",
    clip: {
      src: gradetallyClip,
      poster: gradetallyPoster,
      description: "A final exam being added in GradeTally, which moves the projected grade from 88.06% to 89.93%",
    },
  },
  {
    name: "Lumen",
    summary: "AI literacy game for middle schoolers",
    details:
      "I turned the AI course from Tech of Tomorrow, a youth nonprofit, into a game. The city's AI learned from bad data and knocked out the power, and you fix it by training a robot over 132 short rounds.",
    stack: ["React", "TypeScript", "three.js"],
    site: "https://totlumen.vercel.app",
    code: "https://github.com/imVansh2010/lumen",
    clip: {
      src: lumenClip,
      poster: lumenPoster,
      description:
        "A round of Lumen where the player sets how much each clue counts until an AI sorts all six gems correctly",
    },
  },
  {
    name: "pbtimer",
    summary: "Speedcubing timer",
    details:
      "A modern, simple timer for practicing. It has scrambles for 12 different events and keeps track of your averages and personal bests, plus a graph of your times so you can see if you're getting faster.",
    stack: ["React", "TypeScript", "cubing.js"],
    site: "https://pbtimer.vercel.app",
    code: "https://github.com/imVansh2010/pbtimer",
    clip: {
      src: pbtimerClip,
      poster: pbtimerPoster,
      description: "A solve being timed in pbtimer, then added to the session stats",
    },
  },
];

export const scores = [
  { label: "GPA", value: "3.93" },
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

export const about = {
  text: "I like programming because it gets me to think outside the box and come at problems in ways I normally wouldn't.",
  facts: [
    { label: "Location", value: "Washington State" },
    { label: "Languages", value: "Python, JavaScript, TypeScript, Java" },
    { label: "Tools", value: "React, Node.js, Tailwind CSS, three.js, Git" },
  ],
};
