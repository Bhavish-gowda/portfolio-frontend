import profile from "../assets/profile.png";

export default function Home() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Side */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-blue-500">Bhavish</span>
          </h1>

          <h2 className="text-2xl text-gray-400 mb-6">
            Frontend Developer | React Developer
          </h2>

          <p className="text-gray-500 mb-8">
            I build modern, responsive, and interactive web applications 
            using React, Tailwind, and 3D technologies.
          </p>

          <button className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 transition">
            View Projects
          </button>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile"
            className="w-72 h-72 object-cover rounded-full border-4 border-blue-500 shadow-lg"
          />
        </div>

      </div>

    </section>
  );
}