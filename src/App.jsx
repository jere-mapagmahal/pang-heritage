import React from 'react';
import styled from 'styled-components';
import { HeritageCard } from './molecules/HeritageCard';
import { heritageData } from './data/heritageData';

const AppContainer = styled.div`
  font-family: 'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at top right, rgba(20, 184, 166, 0.15), transparent 50%),
                radial-gradient(circle at bottom left, rgba(245, 158, 11, 0.1), transparent 50%);
    pointer-events: none;
    z-index: 0;
  }
`;

const Hero = styled.section`
  position: relative;
  text-align: center;
  padding: 100px 20px 80px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.4) 100%);
  border-bottom: 2px solid rgba(20, 184, 166, 0.5);
`;

const HeroTitle = styled.h1`
  font-size: 4rem;
  margin: 0;
  font-weight: 900;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #f8fafc;
  text-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  
  span {
    color: #fbbf24;
    display: block;
    font-size: 0.5em;
    letter-spacing: 8px;
    margin-top: 10px;
    text-transform: uppercase;
  }
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
    letter-spacing: 1px;
    
    span {
      font-size: 0.8em;
      letter-spacing: 4px;
    }
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  color: #94a3b8;
  margin: 20px auto 0;
  max-width: 600px;
  line-height: 1.8;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Main = styled.main`
  position: relative;
  z-index: 1;
  max-width: 1300px;
  margin: 0 auto;
  padding: 80px 20px;
`;

const Section = styled.section`
  margin-bottom: 100px;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  color: #f8fafc;
  margin: 0;
  font-weight: 800;
  letter-spacing: 1px;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, #14b8a6, #fbbf24);
    border-radius: 10px;
  }
  
  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const SectionDescription = styled.p`
  font-size: 1.1rem;
  color: #94a3b8;
  margin: 20px 0 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(550px, 1fr));
  gap: 30px;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fill, minmax(450px, 1fr));
    gap: 25px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const HeritageBadge = styled.span`
  display: inline-block;
  background: ${props => props.type === 'iconic' ? 'rgba(251, 191, 36, 0.2)' : 'rgba(20, 184, 166, 0.2)'};
  color: ${props => props.type === 'iconic' ? '#fbbf24' : '#2dd4bf'};
  border: 1px solid ${props => props.type === 'iconic' ? 'rgba(251, 191, 36, 0.4)' : 'rgba(20, 184, 166, 0.4)'};
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 15px;
`;

function App() {
  return (
    <AppContainer>
      <Hero>
        <HeroTitle>
          Bolinao
          <span>Coastal Heritage</span>
        </HeroTitle>
        <HeroSubtitle>
          Discover the hidden gems, rich history, and breathtaking natural wonders of Bolinao, Pangasinan.
        </HeroSubtitle>
      </Hero>

      <Main>
        <Section>
          <SectionHeader>
            <SectionTitle>Iconic Heritage Sites</SectionTitle>
            <SectionDescription>
              Explore the historic churches, lighthouses, and geological wonders of Bolinao
            </SectionDescription>
          </SectionHeader>
          <Grid>
            {heritageData.iconic.map((item) => (
              <div key={item.id}>
                <HeritageBadge type="iconic">Iconic Heritage</HeritageBadge>
                <HeritageCard
                  title={item.title}
                  description={item.description}
                  category={item.category}
                  image={item.image}
                />
              </div>
            ))}
          </Grid>
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>Tourist Spots</SectionTitle>
            <SectionDescription>
              Discover the pristine beaches, refreshing waterfalls, and unique caves of Bolinao
            </SectionDescription>
          </SectionHeader>
          <Grid>
            {heritageData.tourist.map((item) => (
              <div key={item.id}>
                <HeritageBadge type="tourist">Tourist Spot</HeritageBadge>
                <HeritageCard
                  title={item.title}
                  description={item.description}
                  category={item.category}
                  image={item.image}
                />
              </div>
            ))}
          </Grid>
        </Section>
      </Main>
    </AppContainer>
  );
}

export default App;