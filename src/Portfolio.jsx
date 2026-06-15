import React from "react";

const Portfolio = () => {
  return (
    <div className="bg-[#1f1f1f] text-white min-h-screen font-sans">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-4 bg-[#020c3a]">
        <h1 className="text-lg font-semibold">MOHAMMED JIYAD KP</h1>
        <div className="space-x-6 text-sm">
          <a href="#about" className="hover:text-gray-300">ABOUT</a>
          <a href="#skills" className="hover:text-gray-300">SKILLS</a>
          <a href="#contact" className="hover:text-gray-300">CONTACT</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16">
        
        {/* Left */}
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold mb-2">
            HI, I'M MOHAMMED JIYAD KP
          </h1>
          <h2 className="text-lg text-gray-300 mb-4">
            MERN FULL STACK DEVELOPER
          </h2>
          <p className="text-gray-400 mb-6">
            I am a fresher full stack developer who loves building clean and simple web
            applications using MongoDB, Express, React, and Node.js. I enjoy learning new tools
            and writing clean, readable code.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2 bg-[#020c3a] rounded-full shadow-md hover:scale-105 transition">
              Resume
            </button>
            <button className="px-6 py-2 bg-[#020c3a] rounded-full shadow-md hover:scale-105 transition">
              <a href="https://www.linkedin.com/in/mohammed-jiyad-6b606b362"
                               class="btn btn-outline-light btn-lg"
                               target="_blank" rel="noopener noreferrer">
                                LinkedIn  <i class="fa-brands fa-linkedin-in"></i>
                            </a>

            </button>
            <button className="px-6 py-2 bg-[#020c3a] rounded-full shadow-md hover:scale-105 transition">
              
              <a href="https://github.com/jiyad2004">Github</a>
            </button>
            <button className="px-6 py-2 bg-[#020c3a] rounded-full shadow-md hover:scale-105 transition">
             
              <a href="https://mail.google.com/mail/u/0/?ogbl#inbox?compose=new"> Email</a>
            </button>
            

                           
          </div>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0">
          <img
            src="/profile.jpeg" // replace with your image
            alt="profile"
            className="w-72 h-[400px] object-cover rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-10 py-10">
        <div className="bg-[#020c3a] p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">About Me</h2>
          <p className="text-gray-300">
            Hi, I’m a passionate Full Stack Web Developer with a strong interest in building clean,
            responsive, and user-friendly websites. I specialize in the MERN stack and enjoy
            turning ideas into functional web applications. I’m constantly learning and improving
            my skills and love exploring new tools and technologies.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-10 py-10">
        <div className="bg-[#020c3a] p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Skills</h2>

          <div className="flex flex-wrap gap-4">
            {["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB", "Express", "Bootstrap"].map(
              (skill, index) => (
                <span
                  key={index}
                  className="px-5 py-2 border border-gray-400 rounded-full hover:bg-white hover:text-black transition"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-10 py-10">
        <div className="bg-[#020c3a] p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>

          <p className="text-gray-300 mb-2">
            📧 jiyadpmohammed80@gmail.com
          </p>
          <p className="text-gray-300">
            📞 7593056701
          </p>
        </div>
      </section>

    </div>
  );
};

export default Portfolio;