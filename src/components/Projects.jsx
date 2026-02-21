function Projects() {

  const projects = [
    {
      title: "Fareo – One Card One Nation",
      description:
        "Fareo is a smart unified payment system using RFID card and mobile app. Users can perform transport payments, banking, bill payments, and recharge using a single card or UPI. Built using Arduino and Flutter.",
      tech: "Arduino, RFID, Flutter, Firebase",
      github: "https://github.com/Bhavish-gowda/one-card"
    },
    {
      title: "Visitor Management System (VMS)",
      description:
        "A smart visitor tracking system where visitors can pre-register and request entry. Admin approves requests and tracks entry, exit time, and visitor status efficiently.",
      tech: "Flutter, Firebase, App Development",
      github: "https://github.com/Bhavish-gowda/VMS"
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio website built using React and Tailwind CSS to showcase skills and projects.",
      tech: "React, Tailwind CSS, Vite",
      github: "https://github.com/Bhavish-gowda"
    }
  ];

  return (
    <section id="projects" className="bg-black text-white min-h-screen py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-10 text-blue-500 text-center">
          My Projects
        </h2>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-blue-500 hover:scale-105 transition duration-300 flex flex-col"
            >

              <h3 className="text-2xl font-semibold mb-3 text-white">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4 flex-grow">
                {project.description}
              </p>

              <p className="text-blue-400 mb-4 text-sm">
                {project.tech}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto"
              >
                <button className="bg-blue-500 px-6 py-2 rounded-lg hover:bg-blue-600 transition w-full">
                  View Project
                </button>
              </a>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;