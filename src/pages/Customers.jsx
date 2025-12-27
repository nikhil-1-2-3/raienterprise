import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CustomersWrapper = styled.div`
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



const ClientsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3rem;
  
  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const ClientItem = styled.div`
  padding: 1rem 0;
  border-bottom: 1px solid var(--light-gray);
  
  &:last-child {
    border-bottom: none;
  }
  
  h4 {
    color: var(--primary-medium);
    margin-bottom: 0.3rem;
  }
  
  p {
    color: var(--dark-gray);
    margin: 0;
  }
`;

const BenefitsSection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(to right, var(--primary-dark), var(--primary-medium));
  color: white;
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const BenefitCard = styled.div`
  text-align: center;
  padding: 2rem;

  h3 {
    margin: 1.5rem 0 1rem;
  }

  p {
    opacity: 0.9;
  }
`;

const PartnershipSection = styled.section`
  padding: 5rem 0;
`;

const PartnershipContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  align-items: center;
  margin-top: 3rem;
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

  ul {
    padding-left: 1.2rem;
    margin-bottom: 1.5rem;

    li {
      margin-bottom: 0.5rem;
      list-style-type: disc;
      color: var(--dark-gray);
    }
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

const CTASection = styled.section`
  padding: 5rem 0;
  background-color: var(--light-gray);
  text-align: center;
`;

const Customers = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });



  return (
    <CustomersWrapper>


      {/* Key Clients */}
      <Section className="alt-bg">
        <div className="container">
          <SectionTitle>Trusted By Leading Businesses</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem', color: 'var(--dark-gray)' }}
          >
            We're proud to serve a diverse range of automobile service centers across Uttar Pradesh.
          </motion.p>
          
          <ClientsGrid>
            <ClientItem>
              <h4>Chandan Auto Sales</h4>
              <p>Badlapur</p>
            </ClientItem>
            <ClientItem>
              <h4>Yash Auto</h4>
              <p>Dhakwa</p>
            </ClientItem>
            <ClientItem>
              <h4>Anupam TVS</h4>
              <p>Dhakwa</p>
            </ClientItem>
            <ClientItem>
              <h4>Ratandeep Hero</h4>
              <p>Sultanpur</p>
            </ClientItem>
            <ClientItem>
              <h4>SV Auto</h4>
              <p>Raniganj</p>
            </ClientItem>
            <ClientItem>
              <h4>Vijay Auto</h4>
              <p>Dhakwa</p>
            </ClientItem>
            <ClientItem>
              <h4>Prasad Auto Sales</h4>
              <p>Katra Gulab Singh</p>
            </ClientItem>
            <ClientItem>
              <h4>Jagat Moters</h4>
              <p>Dhakwa</p>
            </ClientItem>
            <ClientItem>
              <h4>Himanshu Automobiles</h4>
              <p>Kunda</p>
            </ClientItem>
            <ClientItem>
              <h4>Ahamed Auto</h4>
              <p>Delhupur</p>
            </ClientItem>
            <ClientItem>
              <h4>Sekhar Auto Sales</h4>
              <p>Amethi</p>
            </ClientItem>
            <ClientItem>
              <h4>Garg Auto Sales</h4>
              <p>Amethi</p>
            </ClientItem>
            <ClientItem>
              <h4>Anand Automobiles</h4>
              <p>Lalganj</p>
            </ClientItem>
            <ClientItem>
              <h4>GS Pride Honda</h4>
              <p>Jogapur, Pratapgarh</p>
            </ClientItem>
            <ClientItem>
              <h4>Janta Hero</h4>
              <p>Pratapgarh</p>
            </ClientItem>
            <ClientItem>
              <h4>Gandhi Auto Sales</h4>
              <p>Pratapgarh</p>
            </ClientItem>
            <ClientItem>
              <h4>Goenka Honda</h4>
              <p>Jaunpur</p>
            </ClientItem>
            <ClientItem>
              <h4>Agro Hero</h4>
              <p>Sultanpur</p>
            </ClientItem>
            <ClientItem>
              <h4>Cutcutta TVS</h4>
              <p>Sultanpur</p>
            </ClientItem>
            <ClientItem>
              <h4>Ratandeep Auto Hero</h4>
              <p>Sultanpur</p>
            </ClientItem>
            <ClientItem>
              <h4>Harsh TVS</h4>
              <p>Pratapgarh</p>
            </ClientItem>
          </ClientsGrid>
        </div>
      </Section>

      {/* Partnership Benefits */}
      <BenefitsSection>
        <div className="container">
          <SectionTitle>Benefits of Partnership</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem' }}
          >
            Partnering with Rai Enterprises offers numerous advantages for your automotive service business.
          </motion.p>
          
          <BenefitsGrid>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <BenefitCard>
                <h3>Consistent Supply</h3>
                <p>Reliable bulk delivery schedules to meet your business demands</p>
              </BenefitCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <BenefitCard>
                <h3>Competitive Pricing</h3>
                <p>Cost-effective solutions without compromising on quality</p>
              </BenefitCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <BenefitCard>
                <h3>Custom Solutions</h3>
                <p>Tailored products to match your specific cleaning requirements</p>
              </BenefitCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <BenefitCard>
                <h3>Local Support</h3>
                <p>Direct access to our team for any questions or concerns</p>
              </BenefitCard>
            </motion.div>
          </BenefitsGrid>
        </div>
      </BenefitsSection>

      {/* Long-term Partnership */}
      <PartnershipSection>
        <div className="container">
          <SectionTitle>Building Long-term Relationships</SectionTitle>
          <PartnershipContent>
            <TextContent>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3>Our Commitment to Your Success</h3>
                <p>
                  At Rai Enterprises, we believe in fostering long-term partnerships with our clients. 
                  Our approach goes beyond simple transactions to create value-added relationships that 
                  support your business growth.
                </p>
                <ul>
                  <li>Regular quality audits and feedback sessions</li>
                  <li>Flexible ordering systems to accommodate seasonal demands</li>
                  <li>Priority customer support for partner businesses</li>
                  <li>Exclusive offers and loyalty programs for long-term clients</li>
                  <li>Continuous product improvement based on client feedback</li>
                </ul>
                <p>
                  Our regional expertise and deep understanding of the automotive service industry 
                  enable us to anticipate and respond to your evolving needs effectively.
                </p>
              </motion.div>
            </TextContent>
            <ImageContent>
              <p>Partnership Image</p>
            </ImageContent>
          </PartnershipContent>
        </div>
      </PartnershipSection>

      {/* CTA Section */}
      <CTASection>
        <div className="container">
          <SectionTitle>Become a Valued Partner</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2rem', color: 'var(--dark-gray)' }}
          >
            Join our network of satisfied clients and experience the difference of working with a dedicated partner.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <a href="/contact" className="btn btn--accent">Start Partnership</a>
          </motion.div>
        </div>
      </CTASection>
    </CustomersWrapper>
  );
};

export default Customers;