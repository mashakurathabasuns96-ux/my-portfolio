import React from "react";
import Card from "./components/Card";

export default function App() {
  const cards = [
    {
      title: "Web Development",
      description:
        "Building modern, responsive websites and web applications using React, JavaScript, and modern CSS frameworks.",
      image:
        "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "JavaScript"],
    },
    {
      title: "Photography",
      description:
        "Capturing beautiful moments and landscapes, specializing in street photography and natural lighting techniques.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      tags: ["Creative", "Visual Arts"],
    },
    {
      title: "Fitness & Health",
      description:
        "Passionate about maintaining a healthy lifestyle through regular exercise, yoga, and mindful nutrition practices.",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
      tags: ["Wellness", "Lifestyle"],
    },
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>Mashkura</h1>
        <p>Full Stack Developer & Creative Enthusiast</p>
      </header>

      <section className="card-grid">
        {cards.map((card, i) => (
          <Card key={i} {...card} />
        ))}
      </section>
    </div>
  );
}
