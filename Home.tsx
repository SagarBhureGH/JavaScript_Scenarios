import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchSlides } from '../store/slices/carouselSlice';
import { fetchSiteContent } from '../store/slices/contentSlice';
import Navigation from '../components/Navigation';
import HeroCarousel from '../components/HeroCarousel';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import BenefitsSection from '../components/BenefitsSection';
import Footer from '../components/Footer';
import { Spinner } from 'react-bootstrap';

export function Home() {
  const dispatch = useAppDispatch();
  const carouselLoading = useAppSelector((state) => state.carousel.isLoading);
  const contentLoading = useAppSelector((state) => state.content.isLoading);
  const carouselSlides = useAppSelector((state) => state.carousel.slides);
  const services = useAppSelector((state) => state.content.services);

  useEffect(() => {
    dispatch(fetchSlides());
    dispatch(fetchSiteContent());
  }, [dispatch]);

  const isInitialLoading = (carouselLoading || contentLoading) && 
    carouselSlides.length === 0 && services.length === 0;

  if (isInitialLoading) {
    return (
      <div 
        className="min-vh-100 d-flex flex-column align-items-center justify-content-center"
        style={{ backgroundColor: 'hsl(210, 20%, 98%)' }}
        data-testid="loading-screen"
      >
        <div className="text-center">
          <div 
            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
            style={{
              width: '100px',
              height: '100px',
              backgroundColor: 'hsl(210, 95%, 42%)',
              animation: 'pulse 2s infinite',
            }}
          >
            <i 
              className="bi bi-calculator text-white"
              style={{ fontSize: '2.5rem' }}
            ></i>
          </div>
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: 'Poppins, sans-serif',
              color: 'hsl(210, 10%, 25%)',
            }}
          >
            RAISE ABACUS
          </h2>
          <Spinner 
            animation="border" 
            variant="primary"
            style={{ width: '3rem', height: '3rem' }}
          />
          <p 
            className="mt-3"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              color: 'hsl(210, 8%, 45%)',
            }}
          >
            Loading...
          </p>
        </div>
        <style>{`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.9; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div 
      className="min-vh-100 d-flex flex-column"
      style={{ scrollBehavior: 'smooth' }}
    >
      <Navigation />
      
      <main className="flex-grow-1">
        <HeroCarousel />
        <AboutSection />
        <ServicesSection />
        <BenefitsSection />
      </main>
      
      <Footer />
    </div>
  );
}

export default Home;
