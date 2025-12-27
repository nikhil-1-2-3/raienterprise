import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FooterWrapper = styled.footer`
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-medium) 100%);
  color: var(--text-light);
  padding: 4rem 0 2rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at top right, rgba(220, 38, 38, 0.1) 0%, transparent 30%),
                radial-gradient(circle at bottom left, rgba(16, 185, 129, 0.1) 0%, transparent 30%);
    z-index: 1;
  }
`;

const FooterContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
`;

const FooterSection = styled.div`
  h3 {
    color: white;
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
    position: relative;
    padding-bottom: 0.8rem;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 50px;
      height: 3px;
      background: linear-gradient(to right, var(--secondary), var(--accent));
      border-radius: 2px;
    }
  }

  p {
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 1rem;
    line-height: 1.7;
  }
`;

const FooterLinks = styled.ul`
  li {
    margin-bottom: 0.8rem;
  }

  a {
    color: rgba(255, 255, 255, 0.8);
    transition: var(--transition);
    display: block;
    padding: 0.3rem 0;
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: -15px;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      background: var(--secondary);
      border-radius: 50%;
      opacity: 0;
      transition: var(--transition);
    }

    &:hover {
      color: white;
      padding-left: 10px;
      
      &::before {
        opacity: 1;
        left: 0;
      }
    }
  }
`;



const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
  position: relative;
  z-index: 2;
`;

const CTASection = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 16px;
  margin-top: 1rem;
  
  h3 {
    color: white;
    margin-bottom: 1rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 1.5rem;
  }
  
  .cta-button {
    display: inline-block;
    padding: 0.8rem 1.8rem;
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
    font-size: 0.9rem;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
    }
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <FooterContainer>
            <FooterSection>
              <img src="/logo-removebg-preview.png" alt="Rai Enterprises Logo" style={{ height: '160px', width: 'auto', marginBottom: '1rem' }} />
              <p>
                Premium supplier of hosiery cloth cut pieces, good cut pieces, and end pieces 
                for automobile service centers across Uttar Pradesh.
              </p>
              <p>
                <strong>Contact:</strong><br />
                D. N. Rai<br />
                Phone: 7007833433
              </p>
              <p>
                <strong>Another Contact:</strong><br />
                Ritik Rai<br />
                Phone: 9369963096
              </p>
            </FooterSection>

            <FooterSection>
              <h3>Quick Links</h3>
              <FooterLinks>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About Us</a></li>
                <li><a href="/products">Products</a></li>
                <li><a href="/customers">Customers</a></li>
                <li><a href="/contact">Contact Us</a></li>
              </FooterLinks>
            </FooterSection>

            <FooterSection>
              <h3>Our Products</h3>
              <FooterLinks>
                <li><a href="/products">Hosiery Cloth Cut Pieces</a></li>
                <li><a href="/products">Good Cut Pieces</a></li>
                <li><a href="/products">End Pieces</a></li>
                <li><a href="/products">Custom Sizes</a></li>
                <li><a href="/products">Bulk Orders</a></li>
              </FooterLinks>
            </FooterSection>

            <FooterSection>
              <CTASection>
                <h3>Get In Touch</h3>
                <p>Ready to place a bulk order? Contact us for a customized quote.</p>
                <a href="/contact" className="cta-button">Request Quote</a>
              </CTASection>
            </FooterSection>
          </FooterContainer>

          <Copyright>
            <p>&copy; {new Date().getFullYear()} Rai Enterprises. All rights reserved.</p>
          </Copyright>
        </motion.div>
      </div>
    </FooterWrapper>
  );
};

export default Footer;