import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ContactWrapper = styled.div`
  padding-top: 6rem;
`;

const Section = styled.section`
  padding: 5rem 0;

  &.alt-bg {
    background-color: var(--light-gray);
  }
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: var(--secondary);
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin-top: 3rem;
`;

const ContactInfo = styled.div`
  h3 {
    color: var(--primary-medium);
    margin-bottom: 1.5rem;
  }

  .contact-details {
    margin-bottom: 2rem;

    p {
      display: flex;
      align-items: flex-start;
      margin-bottom: 1rem;

      svg {
        margin-right: 1rem;
        color: var(--primary-medium);
        min-width: 20px;
      }
    }
  }

  .business-hours {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: var(--shadow);

    h4 {
      margin-bottom: 1rem;
      color: var(--primary-medium);
    }

    ul {
      li {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--medium-gray);

        &:last-child {
          border-bottom: none;
        }
      }
    }
  }
`;

const MapContainer = styled.div`
  height: 450px;
  background-color: var(--medium-gray);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-gray);
  margin-top: 2rem;
  overflow: hidden;
  
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

const CTASection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(to right, var(--primary-dark), var(--primary-medium));
  color: white;
  text-align: center;
`;

const Contact = () => {
  return (
    <ContactWrapper>
      {/* Contact Information */}
      <Section>
        <div className="container">
          <SectionTitle>Get In Touch</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem', color: 'var(--dark-gray)' }}
          >
            Have questions about our products or services? Interested in placing a bulk order? 
            Reach out to us and our team will get back to you promptly.
          </motion.p>
          
          <ContactGrid>
            <ContactInfo>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3>Contact Information</h3>
                <div className="contact-details">
                  <p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    Pratapgarh, Uttar Pradesh, India
                  </p>
                  <p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    info@raienterprises.com
                  </p>
                  <p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    D. N. Rai: 7007833433
                  </p>
                  <p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    Ritik Rai: 9369963096
                  </p>
                </div>

                <div className="business-hours">
                  <h4>Business Hours</h4>
                  <ul>
                    <li>
                      <span>Monday - Friday</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </li>
                    <li>
                      <span>Saturday</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </li>
                    <li>
                      <span>Sunday</span>
                      <span>Closed</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </ContactInfo>
          </ContactGrid>

          <MapContainer>
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f0f0', color: '#666' }}>
              <p>Google Maps Embed - Location: Pratapgarh, Uttar Pradesh, India</p>
            </div>
          </MapContainer>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection>
        <div className="container">
          <SectionTitle>Ready to Place an Order?</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2rem' }}
          >
            Contact us today to discuss your bulk order requirements and get a customized quote.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 1rem', backgroundColor: '#dc2626', padding: '1.5rem', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', color: 'white', boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)' }}
          >
            ⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <a href="tel:7007833433" className="btn btn--accent">Call D. N. Rai: 7007833433</a>
              <a href="tel:9369963096" className="btn btn--accent">Call Ritik Rai: 9369963096</a>
            </div>
          </motion.div>
        </div>
      </CTASection>
    </ContactWrapper>
  );
};

export default Contact;