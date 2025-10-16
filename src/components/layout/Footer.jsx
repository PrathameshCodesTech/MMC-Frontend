import styled from 'styled-components';

// Screen sizes for responsive design
const screenSizes = {
  S: 640,
  M: 768,
  L: 1024,
  XL: 1280,
};

// Styled Components for Footer
const FooterContainer = styled.footer`
  background: #111827;
  color: white;
  padding: 4rem 1.5rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const LogoImage = styled.div`
  height: 2rem;
  width: auto;
  
  img {
    height: 100%;
    width: auto;
    filter: brightness(0) invert(1);
  }
`;

const FooterDescription = styled.p`
  color: #9CA3AF;
  max-width: 28rem;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 2rem;
  
  @media (max-width: ${screenSizes.S}px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const FooterLink = styled.a`
  color: #9CA3AF;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s ease;
  cursor: pointer;
  
  &:hover {
    color: white;
  }
`;

const FooterDivider = styled.div`
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #374151;
  width: 100%;
  text-align: center;
`;

const Copyright = styled.p`
  font-size: 0.875rem;
  color: #9CA3AF;
  margin: 0;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <LogoSection>
          <LogoImage>
            <img 
              src="/mmc-logo.png" 
              alt="MMC Convert"
              width={32}
              height={32}
            />
          </LogoImage>
        </LogoSection>
        
        <FooterDescription>
          Secure accounting integration made simple. Transform your workflow today.
        </FooterDescription>
        
        <FooterLinks>
          <FooterLink href="#about">About Us</FooterLink>
          <FooterLink href="#contact">Contact Us</FooterLink>
          <FooterLink href="#privacy">Privacy Policy</FooterLink>
          <FooterLink href="#terms">Terms of Service</FooterLink>
          <FooterLink href="#security">Security</FooterLink>
          <FooterLink href="#support">Support</FooterLink>
        </FooterLinks>
        
        <FooterDivider>
          <Copyright>© 2024 MMC Convert. All rights reserved.</Copyright>
        </FooterDivider>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;