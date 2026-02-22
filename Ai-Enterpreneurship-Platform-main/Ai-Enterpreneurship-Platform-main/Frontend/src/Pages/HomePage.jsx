import { useState } from "react";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import LoginPage from "./LoginPage";

const HomePage = () => {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="bg-sky-100">
      <Navbar setShowLogin={setShowLogin} />

      <div className="px-6 lg:px-24 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Section */}
        <div className="flex-1 text-center px-10 lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Turn Your Idea Into a Real Business
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 mt-4 max-w-xl mx-auto lg:mx-0">
            Use AI to validate ideas, create plans, and launch your startup faster than ever.
          </p>

          <button className="mt-6 bg-blue-600 hover:bg-blue-700 transition-all px-8 py-4 text-lg rounded-xl text-white shadow-lg">
            Describe Your Idea
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 justify-center hidden md:flex">
          <img
            src="../../public/person1.png"
            className="w-72 sm:w-96"
            alt="Person"
          />
        </div>
      </div>

      <Footer />
      {showLogin && (<LoginPage setShowLogin={setShowLogin}/>)}
    </div>
  );
};

export default HomePage;
