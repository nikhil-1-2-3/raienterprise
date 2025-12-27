import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import founderImage from '../assets/Gemini_Generated_Image_6uo95u6uo95u6uo9.png';
import missionVisionImage from '../assets/Gemini_Generated_Image_dgjtwxdgjtwxdgjt.png';

const AboutWrapper = styled.div`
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

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  align-items: center;
`;

const TextContent = styled.div`
  h3 {
    color: var(--primary-medium);
    margin-bottom: 1.5rem;
  }

  p {
    margin-bottom: 1.5rem;
    color: var(--dark-gray);
  }
`;

const ImageContent = styled.div`
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  height: 400px;
  background-color: var(--medium-gray);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-gray);
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const ValueCard = styled.div`
  text-align: center;
  padding: 2rem;
  border-radius: 8px;
  background: white;
  box-shadow: var(--shadow);
  transition: var(--transition);

  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }

  h3 {
    color: var(--primary-medium);
    margin: 1.5rem 0 1rem;
  }

  p {
    color: var(--dark-gray);
  }
`;

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const valueVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <AboutWrapper>
      {/* Company History */}
      <Section>
        <div className="container">
          <SectionTitle>Our Story</SectionTitle>
          <ContentGrid>
            <TextContent>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3>Established in 1998</h3>
                <p>
                  Rai Enterprises was founded with a vision to provide high-quality hosiery cloth 
                  products specifically designed for the automotive industry. Starting as a small 
                  family business in Pratapgarh, we've grown to become a trusted supplier across 
                  Uttar Pradesh.
                </p>
                <p>
                  Over the past 27 years, we've built strong relationships with automobile service 
                  centers in Pratapgarh, Lucknow, and Amethi, becoming their go-to partner for 
                  cleaning solutions.
                </p>
                <p>
                  Our commitment to quality, reliability, and customer satisfaction has driven our 
                  growth and earned us a reputation for excellence in the B2B hosiery cloth market.
                </p>
              </motion.div>
            </TextContent>
            <ImageContent>
              <img src={founderImage} alt="Company Founder" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </ImageContent>
          </ContentGrid>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="alt-bg">
        <div className="container">
          <SectionTitle>Mission & Vision</SectionTitle>
          <ContentGrid>
            <ImageContent>
              <img src={missionVisionImage} alt="Mission and Vision" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </ImageContent>
            <TextContent>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3>Our Mission</h3>
                <p>
                  To provide premium quality hosiery cloth cut pieces, good cut pieces, and end pieces 
                  that meet the specific cleaning needs of automobile service centers, helping them 
                  maintain spotless vehicles and satisfied customers.
                </p>
                <h3 style={{ marginTop: '2rem' }}>Our Vision</h3>
                <p>
                  To be the leading supplier of specialized hosiery cloth products in Uttar Pradesh, 
                  expanding our reach while maintaining the personal relationships and quality standards 
                  that define our brand.
                </p>
              </motion.div>
            </TextContent>
          </ContentGrid>
        </div>
      </Section>

      {/* Core Values */}
      <Section>
        <div className="container">
          <SectionTitle>Core Values</SectionTitle>
          <ValuesGrid>
            <motion.div
              ref={ref}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={valueVariants}
              transition={{ duration: 0.5 }}
            >
              <ValueCard>
                <h3>Quality First</h3>
                <p>We never compromise on the quality of our products, ensuring every piece meets our high standards.</p>
              </ValueCard>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={valueVariants}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ValueCard>
                <h3>Customer Trust</h3>
                <p>Building long-term relationships based on reliability, transparency, and exceptional service.</p>
              </ValueCard>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={valueVariants}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ValueCard>
                <h3>Regional Focus</h3>
                <p>Deep understanding of local market needs and commitment to serving our community.</p>
              </ValueCard>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={valueVariants}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <ValueCard>
                <h3>Innovation</h3>
                <p>Continuously improving our products and processes to better serve our customers.</p>
              </ValueCard>
            </motion.div>
          </ValuesGrid>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{ marginTop: '3rem', padding: '1.5rem', backgroundColor: '#dc2626', borderRadius: '8px', fontWeight: 'bold', color: 'white', textAlign: 'center', boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)' }}
          >
            ⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products
          </motion.div>
        </div>
      </Section>
    </AboutWrapper>
  );
};

export default About;