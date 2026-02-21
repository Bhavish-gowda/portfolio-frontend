function Skills() {
  // Skills with their Wikipedia/Google search URLs
  const skills = [
    {
      name: "C Programming",
      url: "https://www.google.com/search?q=C+programming+language+wikipedia"
    },
    {
      name: "C++",
      url: "https://www.google.com/search?q=C%2B%2B+programming+language+wikipedia"
    },
    {
      name: "JavaScript",
      url: "https://www.google.com/search?q=JavaScript+programming+language+wikipedia"
    },
    {
      name: "React",
      url: "https://www.google.com/search?q=React+JavaScript+library+wikipedia"
    },
    {
      name: "Tailwind CSS",
      url: "https://www.google.com/search?q=Tailwind+CSS+framework+wikipedia"
    },
    {
      name: "HTML",
      url: "https://www.google.com/search?q=HTML+markup+language+wikipedia"
    },
    {
      name: "CSS",
      url: "https://www.google.com/search?q=CSS+styling+language+wikipedia"
    },
    {
      name: "Data Structures & Algorithms",
      url: "https://www.google.com/search?q=Data+Structures+and+Algorithms+wikipedia"
    },
    {
      name: "SQL",
      url: "https://www.google.com/search?q=SQL+database+language+wikipedia"
    },
    {
      name: "App Development",
      url: "https://www.google.com/search?q=Mobile+app+development+wikipedia"
    },
    {
      name: "Git",
      url: "https://www.google.com/search?q=Git+version+control+wikipedia"
    },
    {
      name: "Problem Solving",
      url: "https://www.google.com/search?q=Problem+solving+programming+wikipedia"
    }
  ];

  return (
    <section className="bg-gray-900 text-white py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold mb-10 text-blue-500">
          My Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <a
              key={index}
              href={skill.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-gray-800 to-black border-2 border-gray-700 rounded-lg py-4 px-6 text-center cursor-pointer transform transition-all duration-300 hover:scale-110 hover:rotate-3 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/50"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "perspective(1000px) rotateY(5deg) rotateX(5deg) scale(1.1) translateZ(20px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1) translateZ(0px)";
              }}
            >
              {/* 3D Effect Layer */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Content */}
              <span className="relative z-10 font-semibold text-sm md:text-base">
                {skill.name}
              </span>
              
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 group-hover:animate-shimmer"></div>
            </a>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;