"use client";
 
import React from "react";
import { Carousel, Card } from "../components/ui/apple-cards-carousel";


function Blogs() {
    

    const data = [
  {
    category: "Web Development",
    title: "You can do more with Web Development.",
    src: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=3556&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: <DummyContent />,
  },
  {
    category: "SEO",
    title: "Enhance your productivity.",
    src: "https://images.unsplash.com/photo-1531554694128-c4c6665f59c2?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: <DummyContent />,
  },
  {
    category: "Event Planing",
    title: "Launching the new Apple Vision Pro.",
    src: "https://images.unsplash.com/photo-1713869791518-a770879e60dc?q=80&w=2333&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: <DummyContent />,
  },
 
  {
    category: "Smart Branding",
    title: "Maps for your iPhone 15 Pro Max.",
    src: "https://images.unsplash.com/photo-1599202860130-f600f4948364?q=80&w=2515&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: <DummyContent />,
  },
  {
    category: "Video Editing",
    title: "Photography just got better.",
    src: "https://images.unsplash.com/photo-1602081957921-9137a5d6eaee?q=80&w=2793&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: <DummyContent />,
  },
  {
    category: "Hiring",
    title: "Hiring for a Staff Software Engineer",
    src: "https://images.unsplash.com/photo-1511984804822-e16ba72f5848?q=80&w=2048&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: <DummyContent />,
  },
];
    const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} layout={true} />
  ));
  return (
     <div className="w-full h-full py-5">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        Get to know your iSad.
      </h2>
      <Carousel items={cards} />
    </div>
  )
}
const DummyContent = () => {
    const blogData = [
  {
    id: 1,
    title: "Data-Driven Strategies That Convert",
    excerpt:
      "In today’s digital landscape, intuition isn’t enough. We combine analytics, user behavior, and A/B testing to build campaigns that don’t just look good—they perform.",
    image: "https://assets.aceternity.com/macbook.png",
  },
  {
    id: 2,
    title: "Why Your Brand Needs a Consistent Voice",
    excerpt:
      "From social media to email newsletters, consistency builds trust. We help brands craft a unique tone that resonates across every touchpoint—without sounding robotic.",
    image: "https://assets.aceternity.com/macbook.png",
  },
  {
    id: 3,
    title: "The Future of Digital Marketing Is Personalization",
    excerpt:
      "Generic ads are dead. Today’s consumers expect tailored experiences. Our AI-powered segmentation tools deliver the right message—to the right person—at the right time.",
    image: "https://assets.aceternity.com/macbook.png",
  },
  {
    id: 4,
    title: "Cinematic Storytelling: Elevate Your Brand with Professional Video Editing",
    excerpt:
      "Great content deserves great presentation. Our video editing team transforms raw footage into compelling visual stories that captivate audiences and amplify your message across platforms.",
    image: "https://assets.aceternity.com/macbook.png", // Consider replacing with a video editing or timeline interface image
  },
  {
    id: 5,
    title: "From Concept to Execution: Seamless Event Planning for Modern Brands",
    excerpt:
      "Whether it's a product launch or a corporate gala, we handle every detail—venue, logistics, branding, and guest experience—so your event leaves a lasting impression.",
    image: "https://assets.aceternity.com/macbook.png", // Consider an event or venue photo later
  },
  {
    id: 6,
    title: "Beyond Logos: Building a Brand That Connects and Converts",
    excerpt:
      "Branding is more than aesthetics—it’s your promise to customers. We develop cohesive brand identities that reflect your values, differentiate you from competitors, and drive loyalty.",
    image: "https://assets.aceternity.com/macbook.png", // Ideal for mood boards or brand guidelines visuals
  },
  {
    id: 7,
    title: "SEO That Works: Rank Higher, Reach Further, and Grow Organically",
    excerpt:
      "Stop guessing what Google wants. Our white-hat SEO strategies—keyword research, technical optimization, and content planning—help you dominate search results and attract qualified traffic.",
    image: "https://assets.aceternity.com/macbook.png", // Could feature analytics dashboards or SEO tools
  },
];
  return (
    <>
      
      {blogData.map((post) => (
        <div
          key={`blog-post-${post.id}`}
          className="bg-[#F5F5F7] p-8 md:p-14 rounded-3xl mb-6"
        >
          <p className="text-neutral-600 text-base md:text-2xl font-sans max-w-3xl mx-auto">
            <span className="font-bold text-neutral-800">{post.title}</span>{" "}
            {post.excerpt}
          </p>
          <img
            src={post.image}
            alt={`Illustration for ${post.title}`}
            className="md:w-1/2 md:h-auto h-full w-full mx-auto object-contain mt-6"
          />
        </div>
      ))}
    </>
  );
};

export default Blogs