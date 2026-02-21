import Navbar from "../components/Navbar";

function AboutPage() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Hey there <span className="text-blue-500">👋</span>, I'm{" "}
              <span className="text-blue-500">Bhavish R</span>
            </h1>
            <h3 className="text-2xl md:text-3xl text-gray-300 mb-2">
              🚀 Aspiring Software Engineer | CSE Undergrad | C++ Enthusiast &
              Passionate Developer
            </h3>
            <p className="text-gray-400 text-lg mt-4">
              ✨ "Code. Create. Conquer." ✨
            </p>
          </div>

          {/* About Me Section */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-blue-500">
              💻 About Me
            </h2>
            <div className="space-y-4 text-gray-300">
              <p className="flex items-start gap-3">
                <span className="text-2xl">🛠️</span>
                <span>
                  Currently exploring and building cool projects with{" "}
                  <span className="text-blue-400 font-semibold">Flutter</span>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-2xl">🌱</span>
                <span>
                  Focusing on{" "}
                  <span className="text-blue-400 font-semibold">
                    DSA in C++
                  </span>{" "}
                  for problem-solving and competitive programming
                </span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <span>
                  Interested in{" "}
                  <span className="text-blue-400 font-semibold">
                    Software Development, AI/ML, and Backend Development
                  </span>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-2xl">📫</span>
                <span>
                  Reach me at:{" "}
                  <a
                    href="mailto:bhavishbhavishr@gmail.com"
                    className="text-blue-400 hover:text-blue-500 transition"
                  >
                    bhavishbhavishr@gmail.com
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-2xl">⚡</span>
                <span>
                  Fun fact: I'm a calm learner who thrives on challenges and
                  innovation ✨
                </span>
              </p>
            </div>
          </div>

          {/* Tech Toolkit Section */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-blue-500">
              🧰 My Tech Toolkit
            </h2>
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <img
                src="https://skillicons.dev/icons?i=c,cpp,python,flutter,html,css,git,github,vscode"
                alt="Tech Stack"
                className="h-16"
              />
              <img
                src="https://raw.githubusercontent.com/devicons/devicon/master/icons/numpy/numpy-original.svg"
                width="48"
                height="48"
                alt="numpy"
                className="mx-2"
              />
              <img
                src="https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg"
                width="48"
                height="48"
                alt="pandas"
                className="mx-2"
              />
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* LeetCode Stats */}
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-blue-500">
                  🧠 LeetCode Stats
                </h3>
                <a
                  href="https://leetcode.com/BHSVISH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-500 transition text-sm"
                >
                  View Profile →
                </a>
              </div>
              <div className="bg-black rounded-lg p-4 mb-4">
                <img
                  src="https://leetcard.jacoblin.cool/BHSVISH?theme=dark&font=baloo&ext=contest"
                  alt="LeetCode Stats"
                  className="w-full h-auto rounded"
                />
              </div>
              <p className="text-gray-400 text-sm text-center">
                *(Live data from LeetCode — updates automatically!)*
              </p>
            </div>

            {/* GitHub Stats */}
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-blue-500">
                  🌟 GitHub Highlights
                </h3>
                <a
                  href="https://github.com/Bhavish-gowda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-500 transition text-sm"
                >
                  View Profile →
                </a>
              </div>
              <div className="space-y-4">
                <img
                  src="https://github-readme-stats.vercel.app/api?username=Bhavish-gowda&show_icons=true&theme=github_dark&hide_border=true"
                  alt="GitHub Stats"
                  className="w-full h-auto rounded"
                />
                <img
                  src="https://github-readme-streak-stats.herokuapp.com/?user=Bhavish-gowda&theme=github_dark&hide_border=true"
                  alt="GitHub Streak"
                  className="w-full h-auto rounded"
                />
                <img
                  src="https://github-readme-stats.vercel.app/api/top-langs/?username=Bhavish-gowda&layout=compact&theme=github_dark&hide_border=true"
                  alt="Top Languages"
                  className="w-full h-auto rounded"
                />
              </div>
            </div>
          </div>

          {/* Competitive Programming Section */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-blue-500">
              📊 Competitive Programming
            </h2>
            <div className="text-gray-300">
              <p className="mb-4">
                Passionate about solving algorithmic challenges and improving
                problem-solving skills through competitive programming platforms.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://leetcode.com/BHSVISH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition flex items-center gap-2"
                >
                  <span>🧠</span>
                  <span>LeetCode Profile</span>
                </a>
                <a
                  href="https://github.com/Bhavish-gowda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg transition flex items-center gap-2"
                >
                  <span>💻</span>
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>
          </div>

          {/* Fun Section */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-6 text-blue-500">
              🧭 Fun Section
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <img
                src="https://komarev.com/ghpvc/?username=Bhavish-gowda&color=blueviolet"
                alt="Profile views"
              />
              <img
                src="https://img.shields.io/github/followers/Bhavish-gowda?label=Follow&style=social"
                alt="GitHub Followers"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
