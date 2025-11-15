import pic from "./profile.svg";
import hero from "./Hero-pic.jpg";

import html from "./skills/HTML5.png";
import css from "./skills/CSS3.png";
import js from "./skills/JavaScript.png";
import reactjs from "./skills/React.png";
import nodejs from "./skills/Node.js.png";
import express from "./skills/Express.png";
import mongo from "./skills/MongoDB.png";
import mongoose from "./skills/Mongoose.js.png";

import p1 from "./projects/project-1.jpg";
import p2 from "./projects/project-2.jpg";
import p3 from "./projects/project-3.jpg";
import p4 from "./projects/project-4.jpg";

import s1 from "./socialMedia/code.png";
import s2 from "./socialMedia/linkedIn.svg";
import s3 from "./socialMedia/github.svg";
import close from "./socialMedia/close.png";

import download from "./socialMedia/download.png";
import pdf from "./AkashSharmaCV2.pdf";

export const asset = { pic, hero, close };

export const SkillImg = [
  { img: html, name: "HTML", level: "90%" },
  { img: css, name: "CSS", level: "85%" },
  { img: js, name: "JAVASCRIPT", level: "78%" },
  { img: reactjs, name: "REACT JS", level: "84%" },
  { img: nodejs, name: "NODE JS", level: "75%" },
  { img: express, name: "EXPRESS JS", level: "72%" },
  { img: mongo, name: "MONGODB", level: "80%" },
  { img: mongoose, name: "MONGOOSE JS", level: "69%" },
];

export const projectImg = [
  {
    img: p1,
    name: "CARA",
    repoLink: "https://github.com/Akash-Sharma-2002/Project-CARA.git",
    liveLink: "https://project-cara.vercel.app/",
    description:
      "CARA–E-Commerce Clothing Website is a sleek and responsive online store built with the MERN stack (MongoDB, Express.js, React.js, Node.js).",
  },
  {
    img: p2,
    name: "Food-App",
    repoLink: "https://github.com/Akash-Sharma-2002/Food-App.git",
    liveLink: "https://food-app-eosin-six.vercel.app/",
    description:
      "The Food App is a dynamic web application designed to provide users with an intuitive platform for browsing and ordering food online.",
  },
  {
    img: p3,
    name: "Bike-Rental App",
    repoLink: "https://github.com/Akash-Sharma-2002/project.git",
    liveLink: "https://project-pro-delta.vercel.app/",
    description:
      "The Bike Rental application is a Frontend website made with Bolt.new AI, which allows the user to book any bike or bycycle for a temporary time period.",
  },
  {
    img: p4,
    name: "Book-E-Pedia",
    repoLink: "https://github.com/Akash-Sharma-2002/Book-E-Pedia.git",
    liveLink: "#",
    description:
      "The Bike Rental application is a Frontend website made with Bolt.new AI, which allows the user to book any bike or bycycle for a temporary time period.",
  },
];

export const socialImg = [
  { img: s1, link: "https://www.codechef.com/users/akash_21221" },
  { img: s3, link: "https://github.com/Akash-Sharma-2002" },
  { img: s2, link: "https://www.linkedin.com/in/akash-sharma-52484b192" },
];

export const down = download;

export const pDF = pdf;
