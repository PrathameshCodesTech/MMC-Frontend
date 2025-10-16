import { useState } from 'react';
import styled from 'styled-components';
import MigrationModal from '../components/modals/MigrationModal';

// Note: Replace these with your actual image paths
const HERO_IMAGE = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Sep%208%2C%202025%2C%2004_40_00%20PM-XzF723JHW9iFtF3T0keGKJA9E2RGSD.png';

// Screen sizes for responsive design
const screenSizes = {
  S: 640,
  M: 768,
  L: 1024,
  XL: 1280,
};

// Styled Components for Landing Page
const LandingContainer = styled.div`
  background: transparent;
  min-height: 100vh;
`;

const Section = styled.section`
  padding: 6rem 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: ${screenSizes.L}px) {
    padding: 4rem 1rem;
  }
`;

const HeroSection = styled(Section)`
  padding-top: 8rem;
  padding-bottom: 6rem;
  text-align: center;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  background: #EBF8FF;
  color: #2563EB;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 3rem;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  line-height: 1.1;
  color: #111827;
  margin-bottom: 2rem;
  font-weight: 300;
  
  @media (max-width: ${screenSizes.L}px) {
    font-size: 2.5rem;
  }
  
  @media (max-width: ${screenSizes.S}px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: #6B7280;
  margin-bottom: 3rem;
  max-width: 32rem;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  margin-bottom: 4rem;
  
  @media (min-width: ${screenSizes.S}px) {
    flex-direction: row;
  }
`;

const PrimaryButton = styled.button`
  background: #2ba9ec;
  color: white;
  padding: 1rem 2rem;
  font-size: 1.125rem;
  font-weight: 600;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: background 0.3s ease;
  
  &:hover {
    background: #1e8bc4;
  }
`;

const SecondaryButton = styled.button`
  background: transparent;
  color: #374151;
  padding: 1rem 2rem;
  font-size: 1.125rem;
  font-weight: 600;
  border-radius: 0.5rem;
  border: 1px solid #D1D5DB;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: #F9FAFB;
  }
`;

const HeroImage = styled.div`
  position: relative;
  max-width: 64rem;
  margin: 0 auto;
  
  img {
    width: 100%;
    height: auto;
  }
`;

const FeaturesSection = styled(Section)`
  padding: 4rem 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  color: #111827;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 300;
  line-height: 1.2;
  
  @media (max-width: ${screenSizes.L}px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.25rem;
  color: #6B7280;
  text-align: center;
  max-width: 32rem;
  margin: 0 auto 5rem;
  line-height: 1.6;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 72rem;
  margin: 0 auto;
`;

const Card = styled.div`
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;

const CardHeader = styled.div`
  padding: 2rem;
  text-align: center;
`;

const CardIcon = styled.div`
  width: 3rem;
  height: 3rem;
  background: #F3F4F6;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
`;

const CardDescription = styled.p`
  color: #6B7280;
  line-height: 1.6;
`;

const HowItWorksSection = styled(Section)`
  padding: 6rem 1.5rem;
  background: transparent;
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  max-width: 80rem;
  margin: 0 auto;
`;

const StepCard = styled.div`
  text-align: center;
  position: relative;
`;

const StepNumber = styled.div`
  width: 5rem;
  height: 5rem;
  background: ${props => props.gradient};
  border-radius: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
  }
  
  span {
    font-size: 1.875rem;
    font-weight: 700;
    color: white;
  }
`;

const ArrowRight = styled.div`
  position: absolute;
  right: -1.5rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.5rem;
  height: 1.5rem;
  color: #6B7280;
  
  @media (max-width: ${screenSizes.L}px) {
    display: none;
  }
  
  &::after {
    content: '→';
    font-size: 1.5rem;
  }
`;

const StepTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
`;

const StepDescription = styled.p`
  font-size: 1.125rem;
  color: #6B7280;
  line-height: 1.6;
`;

const CTASection = styled(Section)`
  padding: 8rem 1.5rem;
  text-align: center;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  color: #111827;
  margin-bottom: 2rem;
  font-weight: 400;
  line-height: 1.2;
  
  @media (max-width: ${screenSizes.L}px) {
    font-size: 2rem;
  }
`;

const CTASubtitle = styled.p`
  font-size: 1.25rem;
  color: #6B7280;
  margin-bottom: 3rem;
  max-width: 32rem;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const FeaturesList = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  font-size: 0.875rem;
  color: #6B7280;
  margin-top: 2rem;
  
  @media (max-width: ${screenSizes.S}px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  
  &::before {
    content: '✓';
    color: #10B981;
    margin-right: 0.5rem;
    font-weight: bold;
  }
`;

// Icons (using simple CSS-based icons)
const ZapIcon = styled.div`
  width: 1.5rem;
  height: 1.5rem;
  background: #6B7280;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M13 10V3L4 14h7v7l9-11h-7z'/%3E%3C/svg%3E") no-repeat center;
  mask-size: contain;
`;

const ShieldIcon = styled.div`
  width: 1.5rem;
  height: 1.5rem;
  background: #6B7280;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'/%3E%3C/svg%3E") no-repeat center;
  mask-size: contain;
`;

const ClockIcon = styled.div`
  width: 1.5rem;
  height: 1.5rem;
  background: #6B7280;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'/%3E%3C/svg%3E") no-repeat center;
  mask-size: contain;
`;

const CheckIcon = styled.div`
  width: 1rem;
  height: 1rem;
  background: #10B981;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M5 13l4 4L19 7'/%3E%3C/svg%3E") no-repeat center;
  mask-size: contain;
  margin-right: 0.5rem;
`;

const Home = () => {
  const [isMigrationModalOpen, setIsMigrationModalOpen] = useState(false);

  const handleMigrationContinue = (data) => {
    // Store migration data in localStorage
    localStorage.setItem('migrationData', JSON.stringify(data));
    // Redirect to auth/xero (you'll need to implement this route)
    window.location.href = '/auth/xero';
  };

  return (
    <LandingContainer>
      {/* Hero Section */}
      <HeroSection>
        <div style={{ maxWidth: '64rem', margin: '0 auto', textAlign: 'center' }}>
          <Badge>MMC Convert</Badge>
          
          <HeroTitle>
            Effortlessly convert your
            <br />
            Quickbooks data to Xero.
          </HeroTitle>
          
          <HeroSubtitle>
            Effortlessly convert your Quickbooks data to separate, aby ealinitng,
            <br />
            vand conenteey play tenate searue.
          </HeroSubtitle>
          
          <ButtonGroup>
            <PrimaryButton
              onClick={() => setIsMigrationModalOpen(true)}
            >
              Quick start with Xero
            </PrimaryButton>
          </ButtonGroup>
          
          <HeroImage>
            <img
              src={HERO_IMAGE}
              alt="QuickBooks to Xero conversion visualization"
            />
          </HeroImage>
        </div>
      </HeroSection>

      {/* Features Section */}
      <FeaturesSection>
        <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <Card>
              <CardHeader>
                <CardIcon>
                  <ZapIcon />
                </CardIcon>
                <CardTitle>Lightning fast sync</CardTitle>
                <CardDescription>
                  Perve senudans pao cite
                  <br />
                  cartooadti abot pat lemt,
                  <br />
                  coatrens seconering.
                  <br />
                  Vtede seo uot tit cop arus
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardIcon>
                  <ShieldIcon />
                </CardIcon>
                <CardTitle>Bank-level security</CardTitle>
                <CardDescription>
                  Dre cureacting tbvet gour
                  <br />
                  ne cboetit viabe entitie
                  <br />
                  Vetcoubringe dng teskop us
                  <br />
                  vnis olo tuning aooboince.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardIcon>
                  <ClockIcon />
                </CardIcon>
                <CardTitle>Save hours weekly</CardTitle>
                <CardDescription>
                  Dreenuadt pealtercoring
                  <br />
                  atigottinecttuarbeen tit
                  <br />
                  econetssty wth keve acct
                  <br />
                  eu ceidcit racbrienk.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </FeaturesSection>

      {/* Features Section 2 */}
      <FeaturesSection id="features">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <SectionTitle>Built for modern businesses</SectionTitle>
          <SectionSubtitle>
            Everything you need to keep your financial data synchronized and your business running smoothly.
          </SectionSubtitle>
        </div>

        <CardGrid>
          <Card>
            <CardHeader>
              <CardIcon>
                <ZapIcon />
              </CardIcon>
              <CardTitle>Lightning fast sync</CardTitle>
              <CardDescription>
                Real-time synchronization ensures your data is always up-to-date across both platforms with zero delays.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardIcon>
                <ShieldIcon />
              </CardIcon>
              <CardTitle>Bank-level security</CardTitle>
              <CardDescription>
                Your financial data is protected with enterprise-grade encryption and security protocols you can trust.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardIcon>
                <ClockIcon />
              </CardIcon>
              <CardTitle>Save hours weekly</CardTitle>
              <CardDescription>
                Eliminate manual data entry and reduce errors with intelligent automated synchronization.
              </CardDescription>
            </CardHeader>
          </Card>
        </CardGrid>
      </FeaturesSection>

      {/* How It Works Section */}
      <HowItWorksSection id="how-it-works">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <SectionTitle>Simple. Secure. Seamless.</SectionTitle>
          <SectionSubtitle>
            Get up and running in minutes with our streamlined three-step process.
          </SectionSubtitle>
        </div>

        <StepsGrid>
          <StepCard>
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
              <StepNumber gradient="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <span>1</span>
              </StepNumber>
              <ArrowRight />
            </div>
            <StepTitle>Connect Your Accounts</StepTitle>
            <StepDescription>
              Securely link your QuickBooks Online and Xero accounts using OAuth authentication in just a few clicks.
            </StepDescription>
          </StepCard>

          <StepCard>
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
              <StepNumber gradient="linear-gradient(135deg, #10B981, #059669)">
                <span>2</span>
              </StepNumber>
              <ArrowRight />
            </div>
            <StepTitle>Configure Sync Settings</StepTitle>
            <StepDescription>
              Choose what data to sync and set your preferred synchronization schedule with our intuitive interface.
            </StepDescription>
          </StepCard>

          <StepCard>
            <div style={{ marginBottom: '2rem' }}>
              <StepNumber gradient="linear-gradient(135deg, #8B5CF6, #7C3AED)">
                <span>3</span>
              </StepNumber>
            </div>
            <StepTitle>Automatic Sync</StepTitle>
            <StepDescription>
              Sit back and relax as your data syncs automatically between platforms with real-time monitoring.
            </StepDescription>
          </StepCard>
        </StepsGrid>
      </HowItWorksSection>

      {/* CTA Section */}
      <CTASection>
        <div style={{ maxWidth: '64rem', margin: '0 auto', textAlign: 'center' }}>
          <CTATitle>
            Ready to transform your accounting workflow?
          </CTATitle>
          
          <CTASubtitle>
            Join thousands of businesses already using MMC Convert to save time, reduce errors, and focus on what
            matters most.
          </CTASubtitle>
          
          <ButtonGroup>
            <PrimaryButton
              onClick={() => setIsMigrationModalOpen(true)}
            >
              Start Free Trial
            </PrimaryButton>
          </ButtonGroup>
          
          <FeaturesList>
            <FeatureItem>
              <CheckIcon />
              14-day free trial
            </FeatureItem>
            <FeatureItem>
              <CheckIcon />
              No setup fees
            </FeatureItem>
            <FeatureItem>
              <CheckIcon />
              Cancel anytime
            </FeatureItem>
          </FeaturesList>
        </div>
      </CTASection>

      {/* Migration Modal */}
      <MigrationModal
        isOpen={isMigrationModalOpen}
        onClose={() => setIsMigrationModalOpen(false)}
        onContinue={handleMigrationContinue}
      />
    </LandingContainer>
  );
};

export default Home;