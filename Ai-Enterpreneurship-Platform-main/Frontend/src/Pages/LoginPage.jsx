import { useState } from "react";

export default function LoginPage({ setShowLogin }) {

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handelPassword = () => {
        // Shorter toggle for booleans
        setShowPassword(prev => !prev);
    }
    
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Logging in with:', { email, password });
        // Add your actual login logic here
        // If successful, you might call setShowLogin(false)
    }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-sky-100 p-6 rounded-xl shadow-xl w-full sm:w-96 md:w-80 max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={() => setShowLogin(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 transition duration-150 p-1 rounded-full hover:bg-sky-200"
          aria-label="Close Login"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>
        
        <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            
            <div className="flex items-center mb-4 mt-2"> 
              <input type="checkbox" className="mr-2" id='checkbox' onClick={handelPassword}/> 
              <label htmlFor='checkbox' className="text-sm">Show Password</label>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-150">
              Submit
            </button>
        </form>
      </div>
    </div>
  );
}