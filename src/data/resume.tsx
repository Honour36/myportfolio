import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Honour Maposa",
  initials: "HM",
  url: "https://github.com/Honour36",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "I press buttons until something works and occasionally Google why it stopped working.",
  summary:
    "I'm focused on building and scaling systems across tech and real estate.\n\nCurrently working on projects that combine software, automation and digital platforms to solve real-world problems. I've explored everything from app development to property marketing, always looking for ways to create efficient, scalable solutions.\n\nRight now, I'm building, experimenting, and refining ideas that have long-term potential.",
  avatarUrl: "/me.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "Maposahonour@gmail.com",
    tel: "+263-775718-706",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Honour36",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/honour-maposa-bb708123b/",
        icon: Icons.linkedin,

        navbar: true,
      },

      email: {
        name: "Send Email",
        url: "mailto:Maposahonour@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "NustLibrary_App",
      href: "https://github.com/Honour36/NustLibrary_App",
      badges: [],
      location: "NUST, Zimbabwe",
      title: "Mobile Library Application",
      logoUrl: "/flutter.jpg",
      start: "2023",
      end: "2024",
      description:
        "A mobile library application built with Dart/Flutter, designed for the NUST community. Enables students to browse, search, and manage library resources from their phones.",
    },
    {
      company: "Library_App2.0",
      href: "https://github.com/Honour36/Library_App2.0",
      badges: ["Open Source"],
      location: "NUST, Zimbabwe",
      title: "Full-Stack Library Management System",
      logoUrl: "/react.png",
      start: "2023",
      end: "2024",
      description:
        "An open-source, full-stack library management system built with TypeScript, tailored specifically for the National University of Science & Technology (NUST). Features a modern web interface bridging the gap between students and library services.",
    },
    {
      company: "TomMyAiChatbot",
      href: "https://github.com/Honour36/TomMyAiChatbot",
      badges: [],
      location: "Remote",
      title: "AI Chatbot & LLM Integration",
      logoUrl: "/next.png",
      start: "2024",
      end: "2024",
      description:
        "A TypeScript-based AI chatbot that interfaces directly with large language models (LLMs) via API, bypassing token-limited consumer chatbot tools. Demonstrates practical API integration and conversational UI design.",
    },
    {
      company: "mujibhawanhasi",
      href: "https://github.com/Honour36/mujibhawanhasi",
      badges: [],
      location: "Remote",
      title: "Parcel Delivery & Logistics System",
      logoUrl: "/node.png",
      start: "2024",
      end: "2024",
      description:
        "A TypeScript parcel delivery system managing the end-to-end logistics of package dispatch, tracking, and delivery — built with a focus on real-world courier workflows.",
    },
    {
      company: "FundMe-Sahwira",
      href: "https://github.com/Honour36/FundMe-Sahwira",
      badges: ["Private"],
      location: "Remote",
      title: "Fintech Crowdfunding Platform",
      logoUrl: "/next.png",
      start: "2024",
      end: "Present",
      description:
        "A full-stack TypeScript fintech application. A funding/crowdfunding platform built with modern web technologies, covering financial flows, user authentication, and transaction management.",
    },
    {
      company: "hi",
      href: "https://github.com/Honour36/hi",
      badges: ["Private"],
      location: "Remote",
      title: "Real Estate Dashboard",
      logoUrl: "/node.png",
      start: "2024",
      end: "Present",
      description:
        "A real estate dashboard for agents and users, providing property listings, agent management, and user-facing search — built as a full-stack web application.",
    },
  ],
  education: [
    {
      school: "National University of Science and Technology",
      href: "https://www.nust.ac.zw",
      degree: "Bachelor Of Science Honours Degree in Computer Science",
      logoUrl: "/nust.png",
      start: "2024",
      end: "2028",
    },
  ],
  projects: [
    {
      title: "Google Digital Marketing & E-commerce Professional Certificate",
      href: "/g_m.png", // Assuming no PDF for this one yet, linking to image
      dates: "",
      active: true,
      description:
        "Covers SEO, paid advertising, email marketing, analytics, and managing end-to-end e-commerce strategies.",
      technologies: ["Marketing", "Content Creation"],
      links: [
        {
          type: "Certificate",
          href: "/g_m.png",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/g_m.png",
      video: "", // No PDF found for this one
    },
    {
      title: "IBM Full-Stack JavaScript Developer Professional Certificate",
      href: "/fjd.pdf",
      dates: "",
      active: true,
      description:
        "Specialised in JavaScript-based full stack development including React, Node.js, Express, and NoSQL databases.",
      technologies: ["SqlDatabases", "Express", "Node.js"],
      links: [
        {
          type: "Certificate",
          href: "/fjd.pdf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/s_d.png",
      video: "/fjd.pdf",
    },
    {
      title: "IBM AI Developer Professional Certificate",
      href: "/aid.pdf",
      dates: "",
      active: true,
      description:
        "Focuses on building AI-powered applications, prompt engineering, and integrating AI APIs into real-world software solutions.",
      technologies: ["TypeScript", "AI", "Next.js"],
      links: [
        {
          type: "Certificate",
          href: "/aid.pdf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/a_d.png",
      video: "/aid.pdf",
    },
    {
      title: "Keller Williams Real Estate Agent Professional Certificate",
      href: "/re.pdf",
      dates: "",
      active: true,
      description:
        "Professional training in real estate sales, client acquisition, property valuation, and transaction management. Specialized in property sales and valuation.",
      technologies: ["Property Sales", "Property Valuation"],
      links: [
        {
          type: "Certificate",
          href: "/re.pdf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/k_w.png",
      video: "/re.pdf",
    },
    {
      title: "IBM AI Engineering Professional Certificate",
      href: "/aie.pdf",
      dates: "",
      active: true,
      description:
        "Covers machine learning, deep learning, neural networks, and model deployment using Python, TensorFlow, and Keras.",
      technologies: ["TensorFlow", "Keras", "Python"],
      links: [
        {
          type: "Certificate",
          href: "/aie.pdf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/a_e.png",
      video: "/aie.pdf",
    },
    {
      title: "IBM Full Stack Software Developer Professional Certificate",
      href: "/fsd.pdf",
      dates: "",
      active: true,
      description:
        "End-to-end web development covering front-end, back-end, cloud deployment, containers, and microservices architecture.",
      technologies: ["TypeScript", "Node.js", "Next.js"],
      links: [
        {
          type: "Certificate",
          href: "/fsd.pdf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/s_e.png",
      video: "/fsd.pdf",
    },
  ],
  hackathons: [],
} as const;
