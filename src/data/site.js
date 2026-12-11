import {
    Camera,
    Clapperboard,
    Code2,
    Megaphone,
    Palette,
    Sparkles,
} from "lucide-react";

import aboutImage from "@/assets/img/about.png";
import aiModelImage from "@/assets/img/AiModel.png";
import aiImage from "@/assets/img/ai-1.jpg";
import cinemaImage from "@/assets/img/cine-1.jpg";
import cinemaImageTwo from "@/assets/img/cine-2.jpg";
import ctaImage from "@/assets/img/cta.jpg";
import digitalMarketingImage from "@/assets/img/digitalmarketing.png";
import graphicsImage from "@/assets/img/graphics.png";
import heroImage from "@/assets/img/hero.jpg";
import webImage from "@/assets/img/web-1.png";
import webImageTwo from "@/assets/img/web-2.png";
import webImageThree from "@/assets/img/web-3.png";
import webImageFour from "@/assets/img/web-4.png";
import webImageFive from "@/assets/img/web-5.png";
import webImageSix from "@/assets/img/web-6.png";
import websiteImage from "@/assets/img/website.png";
import videoEditingImage from "@/assets/img/videoedting.png";
import videoOne from "@/assets/vdo/vdo1.mp4";
import videoTwo from "@/assets/vdo/vdo2.mp4";
import videoThree from "@/assets/vdo/vdo3.mp4";
import videoFour from "@/assets/vdo/vdo4.mp4";
import videoOneThumbnail from "@/assets/vdo/vdo1-thumb.jpg";
import videoTwoThumbnail from "@/assets/vdo/vdo2-thumb.jpg";
import videoThreeThumbnail from "@/assets/vdo/vdo3-thumb.jpg";
import videoFourThumbnail from "@/assets/vdo/vdo4-thumb.jpg";

export const IMAGES = {
    about: aboutImage,
    ai: aiImage,
    cta: ctaImage,
    hero: heroImage,
    web: webImage,
};

export const NAV_LINKS = [
    { id: "home", label: "Home", to: "/" },
    { id: "about", label: "About", to: "/about" },
    { id: "services", label: "Services", to: "/services" },
    { id: "projects", label: "Projects", to: "/projects" },
    { id: "testimonials", label: "Testimonials", to: "/testimonials" },
    { id: "process", label: "Process", to: "/process" },
    { id: "faq", label: "FAQ", to: "/faq" },
    { id: "contact", label: "Contact", to: "/contact" },
];

export const CONTACT = {
    email: process.env.REACT_APP_CONTACT_EMAIL || "shivpawar3722@gmail.com",
    instagram: process.env.REACT_APP_CONTACT_INSTAGRAM || "https://www.instagram.com/shiv_pawar5555?gwpx=MWozMWxtNjRuaWx4bg==",
    instagramHandle: process.env.REACT_APP_CONTACT_INSTAGRAM_HANDLE || "shiv_pawar5555",
    location: "Chinchwad, Pune",
    phoneDisplay: process.env.REACT_APP_CONTACT_PHONE_DISPLAY || "+91 77965 36781",
    phoneRaw: process.env.REACT_APP_CONTACT_PHONE_RAW || "+917796536781",
    whatsapp: process.env.REACT_APP_CONTACT_WHATSAPP || "https://wa.me/917796536781",
};

export const SERVICES = [
    {
        id: "video-editing",
        title: "Video Editing",
        tagline: "Stories with a cinematic finish",
        description: "Thoughtful edits that give every frame a clear purpose and every story a polished finish.",
        bullets: ["Reels and short-form video", "Brand films", "Colour and sound polish", "Motion graphics"],
        image: videoEditingImage,
        icon: Clapperboard,
    },
    {
        id: "social-media",
        title: "Social Media Posts",
        tagline: "A consistent, considered feed",
        description: "Platform-ready creative that keeps your brand recognizable and your content calendar moving.",
        bullets: ["Post and carousel design", "Campaign creative", "Content adaptations", "Visual direction"],
        image: aboutImage,
        icon: Camera,
    },
    {
        id: "ai-model-videos",
        title: "AI Model Videos",
        tagline: "New possibilities for moving image",
        description: "AI-assisted visual production shaped with a clear concept, careful direction and a human edit.",
        bullets: ["AI model concepts", "Product-led visuals", "Short-form campaigns", "Creative finishing"],
        image: aiModelImage,
        icon: Sparkles,
    },
    {
        id: "digital-marketing",
        title: "Digital Marketing",
        tagline: "Creative made to travel further",
        description: "Practical campaign creative and content support to help your brand show up consistently online.",
        bullets: ["Campaign planning", "Social content", "Creative testing", "Performance insights"],
        image: digitalMarketingImage,
        icon: Megaphone,
    },
    {
        id: "web-development",
        title: "Web Development",
        tagline: "A sharper home for your brand",
        description: "Responsive, modern websites that bring your brand story and services together in one place.",
        bullets: ["Responsive websites", "Landing pages", "Website refreshes", "Performance-minded builds"],
        image: websiteImage,
        icon: Code2,
    },
    {
        id: "graphic-design",
        title: "Graphic Design",
        tagline: "Distinctive by design",
        description: "Flexible visual systems and design assets that make your brand feel cohesive across channels.",
        bullets: ["Brand identity", "Campaign assets", "Digital collateral", "Design systems"],
        image: graphicsImage,
        icon: Palette,
    },
];

export const MARQUEE_ITEMS = [
    "Video Editing",
    "AI Model Videos",
    "Web Development",
    "Graphic Design",
    "Digital Marketing",
    "Creative Direction",
];

export const PROJECT_CATEGORIES = [
    { id: "film", label: "Films" },
    { id: "web", label: "Websites" },
];

export const PROJECTS = [
    {
        id: "film-01",
        title: "Film 01",
        subtitle: "SP Creative Studio film",
        category: "film",
        video: videoOne,
        image: videoOneThumbnail,
        tags: ["Film", "Creative"],
    },
    {
        id: "film-02",
        title: "Film 02",
        subtitle: "SP Creative Studio film",
        category: "film",
        video: videoTwo,
        image: videoTwoThumbnail,
        tags: ["Film", "Creative"],
    },
    {
        id: "film-03",
        title: "Film 03",
        subtitle: "SP Creative Studio film",
        category: "film",
        video: videoThree,
        image: videoThreeThumbnail,
        tags: ["Film", "Creative"],
    },
    {
        id: "film-04",
        title: "Film 04",
        subtitle: "SP Creative Studio film",
        category: "film",
        video: videoFour,
        image: videoFourThumbnail,
        tags: ["Film", "Creative"],
    },
    {
        id: "daksh-tours-and-travels",
        title: "Daksh Tours & Travels",
        subtitle: "daksh-tours-and-travels.vercel.app",
        category: "web",
        image: webImageSix,
        tags: ["Website", "Travel"],
        liveUrl: "https://daksh-tours-and-travels.vercel.app/",
    },
    {
        id: "delvoura",
        title: "Delvoura",
        subtitle: "delvoura.com",
        category: "web",
        image: webImage,
        tags: ["Website", "E-commerce"],
        liveUrl: "https://delvoura.com/",
    },
    {
        id: "akayra-lux",
        title: "Akayra Lux",
        subtitle: "akayralux.hkdigiverse.com",
        category: "web",
        image: webImageTwo,
        tags: ["Website", "Luxury"],
        liveUrl: "https://akayralux.hkdigiverse.com/",
    },
    {
        id: "epic-games-hub",
        title: "Epic Games Hub",
        subtitle: "epicgameshub.com",
        category: "web",
        image: webImageThree,
        tags: ["Website", "Gaming"],
        liveUrl: "https://epicgameshub.com/",
    },
    {
        id: "e-cyber-crime-portal",
        title: "E-Cyber Crime Portal",
        subtitle: "e-cyber-crime-portals.vercel.app",
        category: "web",
        image: webImageFour,
        tags: ["Website", "Portal"],
        liveUrl: "https://e-cyber-crime-portals.vercel.app/",
    },
    {
        id: "bhupendra-portfolio",
        title: "Bhupendra Portfolio",
        subtitle: "www-bhupendra-portfolio.netlify.app",
        category: "web",
        image: webImageFive,
        tags: ["Website", "Portfolio"],
        liveUrl: "https://www-bhupendra-portfolio.netlify.app/",
    },
];

export const TESTIMONIALS = [
    {
        id: "sample-video",
        name: "Studio Client",
        location: "Pune",
        service: "Video Editing",
        rating: 5,
        text: "The team brought clarity to the story and care to every detail of the final edit.",
        sample: true,
    },
    {
        id: "sample-design",
        name: "Creative Partner",
        location: "Pune",
        service: "Graphic Design",
        rating: 5,
        text: "The creative felt thoughtful, cohesive and true to the direction we wanted for the brand.",
        sample: true,
    },
    {
        id: "sample-web",
        name: "Business Owner",
        location: "Pune",
        service: "Web Development",
        rating: 5,
        text: "The process was clear from the first conversation, and the finished website feels polished.",
        sample: true,
    },
];

export const WHY_US = [
    {
        title: "One team, many crafts",
        description: "Video, design, AI and web work together under one creative roof.",
    },
    {
        title: "Craft before shortcuts",
        description: "Every deliverable gets considered direction and a careful finishing pass.",
    },
    {
        title: "Clear communication",
        description: "A calm process, honest timelines and clear next steps from the start.",
    },
    {
        title: "Made for your brand",
        description: "The work is shaped around your audience, goals and distinct point of view.",
    },
];

export const PROCESS_STEPS = [
    {
        step: "01",
        title: "Discussion",
        description: "We listen, learn about your goals and get aligned on what success looks like.",
        points: ["Your brief", "Goals and audience", "Open questions"],
    },
    {
        step: "02",
        title: "Planning",
        description: "We agree on the creative direction, deliverables, schedule and review points.",
        points: ["Creative direction", "Scope and timeline", "Clear milestones"],
    },
    {
        step: "03",
        title: "Creative Production",
        description: "The team develops the work, shares progress and refines it with your feedback.",
        points: ["Focused production", "Progress updates", "Thoughtful revisions"],
    },
    {
        step: "04",
        title: "Final Delivery",
        description: "We prepare the approved work in the formats you need and wrap up the project.",
        points: ["Final checks", "Ready-to-use files", "Delivery handoff"],
    },
];

export const FAQS = [
    {
        q: "What services does SP Creative Studio offer?",
        a: "We work across video editing, social media creative, AI-assisted videos, digital marketing, web development and graphic design.",
    },
    {
        q: "How do we get started?",
        a: "Share a little about your project through the contact form. We will follow up to understand your goals and discuss suitable next steps.",
    },
    {
        q: "How long does a project take?",
        a: "Timing depends on the scope and deliverables. We agree on a clear schedule before production begins.",
    },
    {
        q: "Can you work with an existing brand identity?",
        a: "Yes. We can work within your existing guidelines or help develop a new visual direction when the project calls for it.",
    },
    {
        q: "Do you work with clients outside Pune?",
        a: "Yes. Project discussions and collaboration can happen remotely, wherever you are based.",
    },
    {
        q: "Can I request revisions?",
        a: "The review points and revision scope are agreed during planning so expectations stay clear throughout the project.",
    },
    {
        q: "Do you create AI-assisted videos?",
        a: "Yes. We develop AI-assisted visual concepts and shape them through creative direction, editing and finishing.",
    },
    {
        q: "How can I discuss a budget?",
        a: "Share your goals and any budget range in the enquiry form. We can then discuss an approach that fits the project.",
    },
];

export const BUDGET_OPTIONS = [
    "Under ₹10,000",
    "₹10,000 – ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "₹1,00,000+",
    "Let's discuss",
];