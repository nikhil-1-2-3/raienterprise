import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const HeaderWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  z-index: 1000;
  padding: 1.2rem 0;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  &.scrolled {
    padding: 0.8rem 0;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.1);
  }
`;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 1.9rem;
  font-weight: 800;
  color: var(--primary-dark);
  display: flex;
  align-items: center;
  letter-spacing: -0.03em;
  overflow: hidden;
  
  img {
    max-height: 120px;
    width: auto;
    object-fit: contain;
  }

  span {
    color: var(--secondary);
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 2px;
      left: 0;
      width: 100%;
      height: 4px;
      background-color: rgba(220, 38, 38, 0.3);
      z-index: -1;
    }
  }
`;

const Nav = styled.nav`
  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 80%;
    background: linear-gradient(135deg, var(--primary-dark), var(--primary-medium));
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
    padding: 2rem;
    transform: translateX(100%);
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    z-index: 1001;
    display: flex;
    flex-direction: column;

    &.open {
      transform: translateX(0);
    }
  }
`;

const NavList = styled.ul`
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    margin-top: 3rem;
    width: 100%;
  }
`;

const NavItem = styled.li`
  margin: 0 1rem;
  position: relative;

  @media (max-width: 768px) {
    margin: 0.5rem 0;
    width: 100%;
  }
`;

const NavLink = styled(Link)`
  position: relative;
  font-weight: 600;
  color: var(--text-dark);
  padding: 0.5rem 0;
  transition: var(--transition);
  display: block;

  &.active {
    color: var(--secondary);
  }

  &:hover {
    color: var(--secondary);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 3px;
    background: linear-gradient(to right, var(--secondary), var(--accent));
    transition: var(--transition);
    border-radius: 2px;
  }

  &.active::after,
  &:hover::after {
    width: 100%;
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;
    color: white;
    padding: 1rem 0;
    
    &.active,
    &:hover {
      color: var(--accent);
    }
    
    &::after {
      background: linear-gradient(to right, var(--accent), var(--secondary));
    }
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: var(--primary-dark);
  transition: var(--transition);
  
  &:hover {
    color: var(--secondary);
    transform: rotate(90deg);
  }

  @media (max-width: 768px) {
    display: block;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: white;
  transition: var(--transition);
  
  &:hover {
    color: var(--accent);
    transform: rotate(90deg);
  }
`;

const Overlay = styled.div`
  display: none;
  
  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    z-index: 1000;
    backdrop-filter: blur(5px);
  }
`;

const CTAButton = styled(Link)`
  display: inline-block;
  padding: 0.8rem 1.8rem;
  background: linear-gradient(135deg, var(--secondary), #ea580c);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 5px 15px rgba(220, 38, 38, 0.3);
  font-size: 0.9rem;
  margin-left: 1rem;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(220, 38, 38, 0.4);
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileCTA = styled(Link)`
  display: none;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, var(--accent), #2dd4bf);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
  font-size: 1rem;
  text-align: center;
  margin-top: 2rem;
  width: 100%;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
  }
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <HeaderWrapper className={isScrolled ? 'scrolled' : ''}>
      <div className="container">
        <HeaderContainer>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Logo to="/">
              <img src="/logo-removebg-preview.png" alt="Rai Enterprises Logo" />
            </Logo>
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <CTAButton to="/contact">
              Get Quote
            </CTAButton>
            
            <MobileMenuButton onClick={() => setIsMenuOpen(true)}>
              <FiMenu />
            </MobileMenuButton>
          </div>

          <Nav className={isMenuOpen ? 'open' : ''}>
            <CloseButton onClick={() => setIsMenuOpen(false)}>
              <FiX />
            </CloseButton>
            
            <motion.div
              initial="hidden"
              animate="visible"
              variants={navVariants}
              style={{ flex: 1 }}
            >
              <NavList>
                <NavItem>
                  <motion.div variants={itemVariants}>
                    <NavLink 
                      to="/" 
                      className={location.pathname === '/' ? 'active' : ''}
                    >
                      Home
                    </NavLink>
                  </motion.div>
                </NavItem>
                <NavItem>
                  <motion.div variants={itemVariants}>
                    <NavLink 
                      to="/about" 
                      className={location.pathname === '/about' ? 'active' : ''}
                    >
                      About Us
                    </NavLink>
                  </motion.div>
                </NavItem>
                <NavItem>
                  <motion.div variants={itemVariants}>
                    <NavLink 
                      to="/products" 
                      className={location.pathname === '/products' ? 'active' : ''}
                    >
                      Products
                    </NavLink>
                  </motion.div>
                </NavItem>
                <NavItem>
                  <motion.div variants={itemVariants}>
                    <NavLink 
                      to="/customers" 
                      className={location.pathname === '/customers' ? 'active' : ''}
                    >
                      Customers
                    </NavLink>
                  </motion.div>
                </NavItem>
                <NavItem>
                  <motion.div variants={itemVariants}>
                    <NavLink 
                      to="/contact" 
                      className={location.pathname === '/contact' ? 'active' : ''}
                    >
                      Contact
                    </NavLink>
                  </motion.div>
                </NavItem>
              </NavList>
              
              <MobileCTA to="/contact">
                Get Quote
              </MobileCTA>
            </motion.div>
          </Nav>
        </HeaderContainer>
      </div>
      
      <Overlay isOpen={isMenuOpen} onClick={() => setIsMenuOpen(false)} />
    </HeaderWrapper>
  );
};

export default Header;