import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../../api/api";
import { useUser } from "../../context/UserContext";

const AuthForm = ({ mode = "login" }) => {
  const { login } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    let hasError = false;
    
    // Common validation for both modes
    if (!form.username.trim()) {
      newErrors.username = "Username is required";
      hasError = true;
    } else if (form.username.length < 3&& mode==='register') {
      newErrors.username = "Username must be at least 3 characters";
      hasError = true;
    } 
    
    if (!form.password) {
      newErrors.password = "Password is required";
      hasError = true;
    } else if (form.password.length < 6 && mode==='register') {
      newErrors.password = "Password must be at least 6 characters";
      hasError = true;
    }
    
    // Confirm password validation (only for registration)
    if (mode === "register") {
      if (!form.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
        hasError = true;
      } else if (form.password !== form.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
        hasError = true;
      }
    }
    
    // Set errors for both modes to show red borders
    setErrors(newErrors);
    
    return !hasError;
  }

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      let data;
      if (mode === "login") {
        data = await loginUser(form);
      } else {
        const { confirmPassword, ...registrationData } = form;
        data = await registerUser(registrationData);
      }
      
      login(data);
      toast.success(mode === "login" ? "Login Success" : "Registration Success");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.error || 
        (mode === "login" ? "Login failed" : "Registration failed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  function handleChange(e) {
    const { value, name } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  }

  const isLogin = mode === "login";
  const title = isLogin ? "Sign in to start listening" : "Create your account";
  const buttonText = isLogin ? "Sign In" : "Sign Up";
  const otherModeText = isLogin ? "Don't have an account?" : "Already have an account?";
  const otherModeLink = isLogin ? "/register" : "/login";
  const otherModeButtonText = isLogin ? "Sign Up" : "Sign In";

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      {/* left arrow icon  */}
      <div className="absolute top-3 left-5 text-white font-bold text-lg bg-[#242424] rounded-full p-2" onClick={() => navigate('/')}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
      </div>

      <div className="w-full max-w-md text-center px-6">
        <div className="flex justify-center mb-4">
          <img src="/spotify.png" alt="Spotify" className="h-8 w-8" />
        </div>
        <h1 className="text-white text-4xl font-bold mb-6">
          {title}
        </h1>
        
        <div className="text-left mb-4">
          <label className="text-white text-sm font-semibold block mb-2">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter your username"
            className={`w-full px-4 py-2 rounded bg-black border ${
              errors.username ? "border-red-500" : "border-gray-600"
            } text-white focus:outline-none focus:border-white`}
            name="username"
            onChange={handleChange}
            value={form.username}
          />
          {/* Show error message for both login and register */}
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">{errors.username}</p>
          )}
        </div>
        
        <div className="text-left mb-4">
          <label className="text-white text-sm font-semibold block mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            className={`w-full px-4 py-2 rounded bg-black border ${
              errors.password ? "border-red-500" : "border-gray-600"
            } text-white focus:outline-none focus:border-white`}
            onChange={handleChange}
            value={form.password}
          />
          {/* Show error message for both login and register */}
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>
        
        {/* Confirm Password field - only for registration */}
        {!isLogin && (
          <div className="text-left mb-6">
            <label className="text-white text-sm font-semibold block mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              className={`w-full px-4 py-2 rounded bg-black border ${
                errors.confirmPassword ? "border-red-500" : "border-gray-600"
              } text-white focus:outline-none focus:border-white`}
              onChange={handleChange}
              value={form.confirmPassword}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
            )}
          </div>
        )}
        
        <button 
          onClick={handleSubmit} 
          disabled={isSubmitting}
          className={`w-full bg-green-500 hover:bg-green-400 text-black font-semibold py-2 rounded-full transition mb-4 ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {isSubmitting ? "Processing..." : buttonText}
        </button>
        
        <div className="text-center">
          <p className="text-gray-400">
            {otherModeText}{" "}
            <span 
              className="text-green-500 hover:text-green-400 cursor-pointer font-semibold"
              onClick={() => navigate(otherModeLink)}
            >
              {otherModeButtonText}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;