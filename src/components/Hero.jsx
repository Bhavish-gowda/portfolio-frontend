import { Link } from "react-router-dom";
import profile from "../assets/profile.png";

function Hero() {
  return (
    <section id="home" className="min-h-[85vh] flex items-center justify-center bg-gray-900 text-white px-6 pb-8">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left side */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-blue-500">Bhavish</span>
          </h1>

          <h2 className="text-xl md:text-2xl mb-4 text-gray-300">
            Computer Science Student | Future Developer
          </h2>

          <p className="text-gray-400 mb-6">
            I am passionate about DSA Problem solving, Web Dev,App Dev and Backend Development.
            I love building real-world projects and continuously improving my skills.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              {/* Navigate to Projects Page */}
              <Link to="/projects">
                <button className="bg-blue-500 px-6 py-2 rounded-lg hover:bg-blue-600 transition">
                  View Projects
                </button>
              </Link>

              {/* Navigate to Contact Page */}
              <Link to="/contact">
                <button className="border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-black transition">
                  Contact Me
                </button>
              </Link>
            </div>

            {/* About Me Link */}
            <div className="flex items-center gap-2 mt-2">
              <p className="text-gray-400 text-sm">
                To know more about me{" "}
                <Link to="/about">
                  <button className="text-blue-500 hover:text-blue-400 underline font-semibold transition">
                    click here
                  </button>
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="profile"
            className="w-72 h-72 object-cover rounded-full border-4 border-blue-500"
          />
        </div>

      </div>

    </section>
  );
}

export default Hero;