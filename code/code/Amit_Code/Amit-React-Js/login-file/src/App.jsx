import React, { useContext, useState } from 'react';
import './App.css';
import Demo from '../components/Demo';
import Component1 from '../components/UseContent';
import Page from '../components/Contnt';
import { ThemeContext, ThemeProvider } from '../components/Themestate';
import Loopage from '../components/Loopage';



const Themedcomponent = () => {
  const {theme, toggleTheme} = useContext(ThemeContext);
  const bgClass = theme === 'light' ? 'bg-info bg-opacity-50 text-danger' : 'bg-dark bg-opacity-75 text-light';

  return (
    <div className={`p-5 ${bgClass}`} style={{ minHeight: '100vh'}}>
      <h1>Current Theme: {theme}</h1>
      <button className='btn btn-primary mt-3 animated-button' onClick={toggleTheme}>
          Toggle Theme
      </button>
    </div>
  );
};


function App() {
  const [inputValue, setInputValue] = useState('');
  
  const handleSubmit = (e) => {
      e.preventDefault();
    
      if (!inputValue.trim()) {
      alert('Please enter your phone, email, or username.');
    } else {
        alert(`You entered: ${inputValue}`);
      // You can now call your backend/auth API here
    }
  };
  
  const handleGoogleLogin = () => {
      alert('Google login not implemented yet');
    // Add OAuth login logic here
  };

  const handleAppleLogin = () => {
    alert('Apple login not implemented yet');
    // Add OAuth login logic here
  };

  const handleForgotPassword = () => {
    alert('Redirecting to forgot password page...');
    // Navigate to forgot password page
  };
  
  return (
      <>
      <div className="App">
      <div className="logo-box">
        <img src="" alt="logo" className="logo" />
        <h2 className="text-dark">Sign In To</h2>
  
        <button onClick={handleAppleLogin}>
          <img src="/img/pngwing.com-removebg-preview.png" alt="Apple" />
            Sign In with Apple
        </button>
  
        <button onClick={handleGoogleLogin}>
          <img src="/img/google-logo.webp" alt="Google" />
          Sign In with Google
        </button>
  
        <hr />
        <span>or</span>
  
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Phone, email, or username"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit">Next</button>
        </form>
  
        <button onClick={handleForgotPassword}>Forgot Password?</button>
  
        <p>
          Don't have an account? <a href="#">Sign Up</a>
        </p>
      </div>
    </div> */
    /* <ThemeProvider>
      <Themedcomponent />
    </ThemeProvider> 
    <Loopage />
    </>
  )
}
 
export default App;
