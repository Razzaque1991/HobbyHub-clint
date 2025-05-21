import React, { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Home = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("/groups.json")
      .then((res) => res.json())
      .then((data) => {
        const activeGroups = data
          .filter(group => new Date(group.startDate) > new Date())
          .slice(0, 6);
        setGroups(activeGroups);
      });
  }, []);

  return (
    <div className="space-y-16 relative">
      {/* Fixed Theme Toggle Button */}
      <div className="fixed z-50 top-2 right-12 sm:top-4 sm:right-2 md:top-4 md:right-4">
        <ThemeToggle />
      </div>


      {/* Banner / Slider */}
      <div className="carousel w-full h-[250px] sm:h-[350px] md:h-[500px]">
        {[
          {
            id: "slide1",
            image: "https://i.ibb.co/Hpq10GKP/duy-pham-Cecb0-8-Hx-o-unsplash.jpg",
            title: "Find Your Passion",
            text: "Join local hobby groups and build lasting friendships",
            prev: "slide3",
            next: "slide2",
          },
          {
            id: "slide2",
            image: "https://i.ibb.co/bMSKZBtY/s-h-gue-Cj-Mw-Au4-Oq-Y-unsplash.jpg",
            title: "Create Your Own Group",
            text: "Start a community based on your unique interests",
            prev: "slide1",
            next: "slide3",
          },
          {
            id: "slide3",
            image: "https://i.ibb.co/gZRq5k5B/windows-p74ndn-YWRY4-unsplash.jpg",
            title: "Engage, Learn & Enjoy",
            text: "Participate in fun events, workshops, and more",
            prev: "slide2",
            next: "slide1",
          },
        ].map((slide) => (
          <div key={slide.id} id={slide.id} className="carousel-item relative w-full">
            <img src={slide.image} className="w-full object-cover" />
            <div className="absolute bg-black/50 inset-0 flex flex-col justify-center items-center text-white text-center px-4">
              <h2 className="text-xl sm:text-3xl md:text-5xl font-bold">{slide.title}</h2>
              <p className="mt-2 sm:mt-4 text-sm sm:text-base">{slide.text}</p>
            </div>
            <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
              <a href={`#${slide.prev}`} className="btn btn-circle">❮</a>
              <a href={`#${slide.next}`} className="btn btn-circle">❯</a>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Groups */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Groups</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map(group => (
            <Fade key={group._id}>
              <div className="border p-4 rounded-lg shadow hover:shadow-xl transition">
                <img src={group.image} alt={group.name} className="h-40 w-full object-cover rounded-md mb-4" />
                <h3 className="text-xl font-semibold">{group.name}</h3>
                <p className="text-sm mb-2">{group.description.slice(0, 60)}...</p>
                <p className="text-sm text-gray-500">Start: {group.startDate}</p>
                <Link to={`/group/${group._id}`} className="text-blue-600 font-medium mt-2 inline-block">See More</Link>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      {/* Why Join HobbyHub */}
      <section className="bg-gray-100 dark:bg-gray-800 py-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Why Join HobbyHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left text-gray-700 dark:text-gray-200">
            {[
              { title: "🤝 Make New Friends", text: "Meet people who share your passion and grow together." },
              { title: "🎨 Learn New Skills", text: "Attend workshops and collaborative sessions with experts." },
              { title: "🌟 Showcase Talents", text: "Participate in group events and build your portfolio." },
            ].map((item, i) => (
              <div key={i}>
                <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-6">Popular Hobby Categories</h2>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {["Drawing", "Gaming", "Photography", "Cooking", "Reading", "Writing"].map((cat, i) => (
            <span key={i} className="bg-indigo-100 text-indigo-700 dark:bg-indigo-800 dark:text-indigo-100 px-4 py-2 rounded-full text-sm font-medium">
              {cat}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
