import { useState } from 'react';
import styled from 'styled-components';

// Screen sizes for responsive design
const screenSizes = {
  S: 640,
  M: 768,
  L: 1024,
  XL: 1280,
};

// Styled components for the header
const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5rem;
  background: #EBF1F6;
  border-top: 1px solid #D1D9E0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  
  @media (max-width: ${screenSizes.L}px) {
    padding: 1rem 2rem;
  }
  
  @media (max-width: ${screenSizes.S}px) {
    padding: 1rem 1rem;
    flex-direction: column;
    gap: 1rem;
  }
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 80px;
    height: 80px;
    object-fit: contain;
  }
`;

const LogoText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1;
`;

const LogoMain = styled.span`
  font-size: 24px;
  font-weight: 700;
  color: #333333;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
`;

const LogoSub = styled.span`
  font-size: 16px;
  font-weight: 400;
  color: #333333;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
`;

const NavigationContainer = styled.nav`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  @media (max-width: ${screenSizes.S}px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }
`;

const NavLink = styled.a`
  padding: 12px 24px;
  background: #F0F4F8;
  border-radius: 25px;
  text-decoration: none;
  color: #555555;
  font-size: 16px;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  transition: all 0.3s ease;
  display: inline-block;
  cursor: pointer;
  
  &:hover {
    background: #2C333D;
    color: #FFFFFF;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(44, 51, 61, 0.3);
  }
  
  @media (max-width: ${screenSizes.S}px) {
    padding: 10px 20px;
    font-size: 14px;
  }
`;

const Header = ({ className }) => {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeaderContainer className={className}>
      <LogoContainer>
        <LogoIcon>
          <img 
             src="/mmc-logo.png" 
            alt="MMC Logo"
          />
        </LogoIcon>
      </LogoContainer>
      
      <NavigationContainer>
        <NavLink href="#how-it-works">How it Works</NavLink>
        <NavLink href="#features">Features</NavLink>
        <NavLink href="#security">Security</NavLink>
        <NavLink href="#pricing">Pricing</NavLink>
        <NavLink href="#resources">Resources</NavLink>
      </NavigationContainer>
    </HeaderContainer>
  );
};

export default Header;