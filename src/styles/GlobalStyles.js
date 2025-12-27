import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --primary-dark: #0f172a;
    --primary-medium: #1e293b;
    --primary-light: #334155;
    --secondary: #dc2626;
    --accent: #10b981;
    --light-gray: #f8fafc;
    --medium-gray: #e2e8f0;
    --dark-gray: #64748b;
    --text-dark: #1e293b;
    --text-light: #ffffff;
    --transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    --shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    --shadow-hover: 0 12px 24px rgba(0, 0, 0, 0.12);
    --gradient-primary: linear-gradient(135deg, var(--primary-dark), var(--primary-medium));
    --gradient-secondary: linear-gradient(135deg, var(--secondary), #ea580c);
    --gradient-accent: linear-gradient(135deg, var(--accent), #2dd4bf);
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    line-height: 1.6;
    color: var(--text-dark);
    background-color: #ffffff;
    overflow-x: hidden;
    font-feature-settings: "liga" 1, "kern" 1;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
  }

  h1 {
    font-size: 3.5rem;
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }

  h2 {
    font-size: 2.75rem;
    @media (max-width: 768px) {
      font-size: 2.25rem;
    }
  }

  h3 {
    font-size: 2rem;
    @media (max-width: 768px) {
      font-size: 1.75rem;
    }
  }

  p {
    margin-bottom: 1rem;
    color: var(--dark-gray);
  }

  a {
    text-decoration: none;
    color: var(--primary-medium);
    transition: var(--transition);
    position: relative;
    
    &:hover {
      color: var(--secondary);
    }
  }

  ul {
    list-style: none;
  }

  img {
    max-width: 100%;
    display: block;
  }

  .container {
    width: 90%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  .btn {
    display: inline-block;
    padding: 1rem 2rem;
    background-color: var(--primary-medium);
    color: white;
    border-radius: 50px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    border: none;
    cursor: pointer;
    transition: var(--transition);
    box-shadow: var(--shadow);
    font-size: 0.9rem;
    position: relative;
    overflow: hidden;
    z-index: 1;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: 0.5s;
      z-index: -1;
    }

    &:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-hover);
      
      &::before {
        left: 100%;
      }
    }

    &--secondary {
      background: var(--gradient-secondary);
    }

    &--accent {
      background: var(--gradient-accent);
      
      &:hover {
        box-shadow: 0 12px 24px rgba(16, 185, 129, 0.25);
      }
    }
  }

  .section {
    padding: 6rem 0;

    &__title {
      text-align: center;
      margin-bottom: 3rem;
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -15px;
        left: 50%;
        transform: translateX(-50%);
        width: 80px;
        height: 4px;
        background: linear-gradient(to right, var(--secondary), var(--accent));
        border-radius: 2px;
      }
      
      &--left {
        text-align: left;
        
        &::after {
          left: 0;
          transform: none;
        }
      }
    }

    &__subtitle {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 3rem;
      color: var(--dark-gray);
      font-size: 1.2rem;
    }
  }

  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    
    &.visible {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: var(--light-gray);
  }
  
  ::-webkit-scrollbar-thumb {
    background: var(--dark-gray);
    border-radius: 4px;
    
    &:hover {
      background: var(--primary-medium);
    }
  }
  
  /* Selection */
  ::selection {
    background: rgba(220, 38, 38, 0.2);
  }
`;

export default GlobalStyles;