import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import hosieryClothImage from '../assets/IMG_9284_3.jpg';
import goodCutPiecesImage from '../assets/unnamed.png';
import endpiecesImage from '../assets/IMG_9284_3.jpg';

const ProductsWrapper = styled.div`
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

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-hover);
  }

  .product-image {
    height: 250px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
  }

  &:hover .product-image img {
    transform: scale(1.05);
  }

  .product-info {
    padding: 1.5rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;

    h3 {
      color: var(--primary-medium);
      margin-bottom: 1rem;
    }

    p {
      color: var(--dark-gray);
      margin-bottom: 1rem;
      flex-grow: 1;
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
  }
`;

const QualitySection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(to right, var(--primary-dark), var(--primary-medium));
  color: white;
`;

const QualityGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const QualityCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  backdrop-filter: blur(10px);
  transition: var(--transition);

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
  }

  h3 {
    margin: 1.5rem 0 1rem;
  }

  p {
    opacity: 0.9;
  }
`;

const ProcessSection = styled.section`
  padding: 5rem 0;
`;

const StepsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  margin-top: 3rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 60px;
    left: 10%;
    width: 80%;
    height: 3px;
    background: linear-gradient(to right, var(--secondary), var(--accent));
    z-index: 1;

    @media (max-width: 768px) {
      display: none;
    }
  }
`;

const Step = styled.div`
  flex: 1;
  min-width: 250px;
  text-align: center;
  position: relative;
  z-index: 2;

  .step-number {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--secondary), var(--accent));
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    font-weight: bold;
    margin: 0 auto 1.5rem;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    transition: var(--transition);
  }

  &:hover .step-number {
    transform: scale(1.1) rotate(5deg);
  }

  h3 {
    margin-bottom: 1rem;
    color: var(--primary-medium);
  }

  p {
    color: var(--dark-gray);
  }
`;

const CTASection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(135deg, var(--primary-dark), var(--primary-medium));
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, rgba(220, 38, 38, 0.1) 0%, transparent 70%);
    z-index: 1;
  }
`;

const CTAContent = styled.div`
  position: relative;
  z-index: 2;
  max-width: 700px;
  margin: 0 auto;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }
`;

const CTAButton = styled.a`
  display: inline-block;
  padding: 1rem 2.5rem;
  background: linear-gradient(135deg, var(--accent), #2dd4bf);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 10px 20px rgba(16, 185, 129, 0.3);
  font-size: 1rem;
  text-decoration: none;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(16, 185, 129, 0.4);
  }
`;

const Products = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const productVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <ProductsWrapper>
      {/* Products Section */}
      <Section>
        <div className="container">
          <SectionTitle>Our Products</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem', color: 'var(--dark-gray)' }}
          >
            We specialize in high-quality hosiery cloth products specifically designed for the automotive 
            cleaning industry. Our products are trusted by automobile service centers across Uttar Pradesh.
          </motion.p>
          
          <ProductsGrid>
            <motion.div
              ref={ref}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={productVariants}
              transition={{ duration: 0.5 }}
            >
              <ProductCard>
                <div className="product-image">
                  <img src={hosieryClothImage} alt="Hosiery Cloth Cut Pieces" />
                </div>
                <div className="product-info">
                  <h3>Hosiery Cloth Cut Pieces</h3>
                  <p>
                    Precision-cut hosiery cloth pieces designed for efficient vehicle cleaning. 
                    Available in various sizes to meet specific requirements.
                  </p>
                  <ul>
                    <li>High absorbency cotton material</li>
                    <li>Durable construction</li>
                    <li>Available in multiple sizes</li>
                    <li>Bulk packaging options</li>
                  </ul>
                  <div style={{ marginTop: '1rem', padding: '0.8rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '4px', color: '#dc2626', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    ⚠️ Minimum order: 50kg
                  </div>
                </div>
              </ProductCard>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={productVariants}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ProductCard>
                <div className="product-image">
                  <img src={goodCutPiecesImage} alt="Good Cut Pieces" />
                </div>
                <div className="product-info">
                  <h3>Good Cut Pieces</h3>
                  <p>
                    Premium quality cut pieces with minimal imperfections, offering excellent 
                    value for high-volume automotive cleaning applications.
                  </p>
                  <ul>
                    <li>Consistent quality standards</li>
                    <li>Cost-effective solution</li>
                    <li>Ideal for heavy-duty cleaning</li>
                    <li>Customizable dimensions</li>
                  </ul>
                  <div style={{ marginTop: '1rem', padding: '0.8rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '4px', color: '#dc2626', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    ⚠️ Minimum order: 50kg
                  </div>
                </div>
              </ProductCard>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={productVariants}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ProductCard>
                <div className="product-image">
                  <img src={endpiecesImage} alt="End Pieces" />
                </div>
                <div className="product-info">
                  <h3>End Pieces</h3>
                  <p>
                    Versatile end pieces perfect for detailed cleaning tasks. Excellent for 
                    reaching tight spaces in engines and interiors.
                  </p>
                  <ul>
                    <li>Multi-purpose cleaning solution</li>
                    <li>Soft yet durable material</li>
                    <li>Economical option</li>
                    <li>Environmentally conscious</li>
                  </ul>
                  <div style={{ marginTop: '1rem', padding: '0.8rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '4px', color: '#dc2626', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    ⚠️ Minimum order: 50kg
                  </div>
                </div>
              </ProductCard>
            </motion.div>
          </ProductsGrid>
        </div>
      </Section>

      {/* Quality Assurance */}
      <QualitySection>
        <div className="container">
          <SectionTitle>Quality Assurance</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem' }}
          >
            Our commitment to quality ensures that every product meets the highest standards 
            for automotive cleaning applications.
          </motion.p>
          
          <QualityGrid>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <QualityCard>
                <h3>Material Selection</h3>
                <p>
                  We source only premium cotton hosiery materials known for their absorbency 
                  and durability in automotive cleaning applications.
                </p>
              </QualityCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <QualityCard>
                <h3>Manufacturing Process</h3>
                <p>
                  Our precision cutting process ensures consistent sizing and quality, 
                  with rigorous inspection at every stage of production.
                </p>
              </QualityCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <QualityCard>
                <h3>Final Inspection</h3>
                <p>
                  Each batch undergoes thorough quality checks before packaging to ensure 
                  our customers receive only the best products.
                </p>
              </QualityCard>
            </motion.div>
          </QualityGrid>
        </div>
      </QualitySection>

      {/* Manufacturing Process */}
      <ProcessSection>
        <div className="container">
          <SectionTitle>Our Process</SectionTitle>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem', color: 'var(--dark-gray)' }}
          >
            From raw materials to finished products, we maintain strict quality control 
            throughout our manufacturing process.
          </motion.p>
          
          <StepsContainer>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Step>
                <div className="step-number">1</div>
                <h3>Material Sourcing</h3>
                <p>Procurement of premium cotton hosiery materials from trusted suppliers</p>
              </Step>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Step>
                <div className="step-number">2</div>
                <h3>Cutting Process</h3>
                <p>Precision cutting using automated machinery for consistent sizing</p>
              </Step>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Step>
                <div className="step-number">3</div>
                <h3>Quality Check</h3>
                <p>Rigorous inspection of each piece for defects and consistency</p>
              </Step>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Step>
                <div className="step-number">4</div>
                <h3>Packaging & Delivery</h3>
                <p>Secure packaging and timely delivery to our valued customers</p>
              </Step>
            </motion.div>
          </StepsContainer>
        </div>
      </ProcessSection>

      {/* CTA Section */}
      <CTASection>
        <div className="container">
          <CTAContent>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Ready to Place an Order?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Contact us today to discuss your bulk order requirements and get a customized quote.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 1rem', backgroundColor: '#dc2626', padding: '1.5rem', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', color: 'white', boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)' }}
            >
              ⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <CTAButton href="/contact">Request a Quote</CTAButton>
            </motion.div>
          </CTAContent>
        </div>
      </CTASection>
    </ProductsWrapper>
  );
};

export default Products;