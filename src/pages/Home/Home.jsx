import { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router-dom";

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
    <div className="space-y-16">

      {/* Banner / Slider with Navigation */}
      <div className="carousel w-full h-[350px] md:h-[500px]">
        <div id="slide1" className="carousel-item relative w-full">
          <img src="https://i.ibb.co/Hpq10GKP/duy-pham-Cecb0-8-Hx-o-unsplash.jpg" className="w-full object-cover" />
          <div className="absolute bg-black/50 inset-0 flex flex-col justify-center items-center text-white text-center p-4">
            <h2 className="text-3xl md:text-5xl font-bold">Find Your Passion</h2>
            <p className="mt-4">Join local hobby groups and build lasting friendships</p>
          </div>
          <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
            <a href="#slide3" className="btn btn-circle">❮</a>
            <a href="#slide2" className="btn btn-circle">❯</a>
          </div>
        </div>

        <div id="slide2" className="carousel-item relative w-full">
          <img src="https://i.ibb.co/bMSKZBtY/s-h-gue-Cj-Mw-Au4-Oq-Y-unsplash.jpg" className="w-full object-cover" />
          <div className="absolute bg-black/50 inset-0 flex flex-col justify-center items-center text-white text-center p-4">
            <h2 className="text-3xl md:text-5xl font-bold">Create Your Own Group</h2>
            <p className="mt-4">Start a community based on your unique interests</p>
          </div>
          <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
            <a href="#slide1" className="btn btn-circle">❮</a>
            <a href="#slide3" className="btn btn-circle">❯</a>
          </div>
        </div>

        <div id="slide3" className="carousel-item relative w-full">
          <img src="https://i.ibb.co/gZRq5k5B/windows-p74ndn-YWRY4-unsplash.jpg" className="w-full object-cover" />
          <div className="absolute bg-black/50 inset-0 flex flex-col justify-center items-center text-white text-center p-4">
            <h2 className="text-3xl md:text-5xl font-bold">Engage, Learn & Enjoy</h2>
            <p className="mt-4">Participate in fun events, workshops, and more</p>
          </div>
          <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
            <a href="#slide2" className="btn btn-circle">❮</a>
            <a href="#slide1" className="btn btn-circle">❯</a>
          </div>
        </div>
      </div>

      {/* Featured Groups */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Groups</h2>
        <div className="grid md:grid-cols-3 gap-6">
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

      {/* Static Section 1: Why Join HobbyHub */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-6">Why Join HobbyHub?</h2>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div>
              <h4 className="font-semibold text-lg">🤝 Make New Friends</h4>
              <p className="text-gray-700">Meet people who share your passion and grow together.</p>
            </div>
            <div>
              <h4 className="font-semibold text-lg">🎨 Learn New Skills</h4>
              <p className="text-gray-700">Attend workshops and collaborative sessions with experts.</p>
            </div>
            <div>
              <h4 className="font-semibold text-lg">🌟 Showcase Talents</h4>
              <p className="text-gray-700">Participate in group events and build your portfolio.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Static Section 2: Popular Categories */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-6">Popular Hobby Categories</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {["Drawing", "Gaming", "Photography", "Cooking", "Reading", "Writing"].map((cat, i) => (
            <span key={i} className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">
              {cat}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
