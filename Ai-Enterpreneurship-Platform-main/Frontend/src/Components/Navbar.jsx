// import { useNavigate } from "react-router-dom";

const Navbar = ({setShowLogin}) => {

    return (
        <nav className="flex flex-col sm:flex-row items-center justify-between px-6 sm:px-[10%] py-6">
            
            {/* Logo / Title */}
            <h1 className="text-2xl sm:text-3xl font-semibold text-center sm:text-left">
                AI Entrepreneurship Platform
            </h1>

            {/* Right Buttons */}
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
                <button onClick={()=>setShowLogin(true)} className="text-lg sm:text-xl">Log In</button>

                <button className="bg-blue-500 text-lg sm:text-xl px-5 py-2 rounded-lg text-white hover:bg-blue-600">
                    Sign up
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
