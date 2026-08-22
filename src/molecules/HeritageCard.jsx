import React from 'react';
import styled from 'styled-components';

// Landscape Card: Picture sa Left, Text sa Right
const Card = styled.div`
  display: flex;
  flex-direction: row; /* Horizontal layout */
  align-items: stretch;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  min-height: 220px; /* Para hindi masyadong maliit */

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(20, 184, 166, 0.5);
    box-shadow: 0 15px 30px rgba(20, 184, 166, 0.2);
  }

  /* Responsive: Kapag mobile, mag-stack pababa (Column) */
  @media (max-width: 768px) {
    flex-direction: column;
    min-height: auto;
  }
`;

const ImageWrapper = styled.div`
  width: 45%; /* Kalahati ng card ang picture */
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    height: 200px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const CardContent = styled.div`
  padding: 25px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const Title = styled.h3`
  color: #f8fafc;
  font-size: 1.4rem;
  margin: 0 0 10px 0;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

const Category = styled.p`
  display: inline-block;
  background: rgba(20, 184, 166, 0.2);
  color: #2dd4bf;
  border: 1px solid rgba(20, 184, 166, 0.3);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  margin: 0 0 15px 0;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Description = styled.p`
  color: #cbd5e1;
  font-size: 0.95rem;
  line-height: 1.7;
  margin: 0;
`;

export const HeritageCard = ({ title, description, category, image }) => {
  return (
    <Card>
      <ImageWrapper>
        <Image src={image} alt={title} />
      </ImageWrapper>
      <CardContent>
        <Title>{title}</Title>
        <Category>{category}</Category>
        <Description>{description}</Description>
      </CardContent>
    </Card>
  );
};

export default HeritageCard;