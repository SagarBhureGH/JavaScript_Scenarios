import { useEffect, useCallback } from 'react';
import { Carousel, Container, Spinner } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setActiveIndex, nextSlide, setAutoPlaying } from '../store/slices/carouselSlice';
import { Button } from '@/components/ui/button';

export function HeroCarousel() {
  const dispatch = useAppDispatch();
  const { slides, activeIndex, isAutoPlaying, isLoading } = useAppSelector((state) => state.carousel);

  const handleSelect = useCallback((selectedIndex: number) => {
    dispatch(setActiveIndex(selectedIndex));
  }, [dispatch]);

  useEffect(() => {
    if (!isAutoPlaying || slides.length === 0) return;
    
    const interval = setInterval(() => {
      dispatch(nextSlide());
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch, isAutoPlaying, slides.length]);

  const handleMouseEnter = () => {
    dispatch(setAutoPlaying(false));
  };

  const handleMouseLeave = () => {
    dispatch(setAutoPlaying(true));
  };

  if (isLoading || slides.length === 0) {
    return (
      <section 
        id="home" 
        className="position-relative d-flex align-items-center justify-content-center"
        style={{
          height: '70vh',
          minHeight: '500px',
          backgroundColor: 'hsl(210, 20%, 15%)',
        }}
        data-testid="section-hero-loading"
      >
        <div className="text-center">
          <Spinner 
            animation="border" 
            variant="light"
            style={{ width: '3rem', height: '3rem' }}
          />
          <p className="text-white mt-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            Loading slides...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section 
      id="home" 
      className="position-relative"
      data-testid="section-hero"
    >
      <Carousel
        activeIndex={activeIndex}
        onSelect={handleSelect}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        interval={null}
        controls={true}
        indicators={true}
        fade
        className="hero-carousel"
        data-testid="carousel-hero"
      >
        {slides.map((slide) => (
          <Carousel.Item key={slide.id}>
            <div
              className="position-relative d-flex align-items-center justify-content-center"
              style={{
                height: '70vh',
                minHeight: '500px',
                background: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <Container className="text-center position-relative" style={{ zIndex: 2 }}>
                <div
                  className="mx-auto px-4 py-5 rounded-3"
                  style={{
                    maxWidth: '800px',
                    backdropFilter: 'blur(8px)',
                    backgroundColor: 'rgba(0,0,0,0.2)',
                  }}
                >
                  <h1
                    className="display-4 fw-bold text-white mb-3"
                    style={{ 
                      fontFamily: 'Poppins, sans-serif',
                      textShadow: '0 2px 8px rgba(0,0,0,0.4)',
                    }}
                    data-testid={`text-slide-title-${slide.id}`}
                  >
                    {slide.title}
                  </h1>
                  <p
                    className="lead text-white mb-4 opacity-90"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      textShadow: '0 1px 4px rgba(0,0,0,0.3)',
                    }}
                    data-testid={`text-slide-subtitle-${slide.id}`}
                  >
                    {slide.subtitle}
                  </p>
                  <Button
                    size="lg"
                    className="px-5 py-3"
                    style={{
                      backdropFilter: 'blur(8px)',
                    }}
                    data-testid={`button-slide-cta-${slide.id}`}
                    onClick={() => {
                      const element = document.querySelector(slide.ctaLink);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {slide.ctaText}
                    <i className="bi bi-arrow-right ms-2"></i>
                  </Button>
                </div>
              </Container>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <style>{`
        .hero-carousel .carousel-control-prev,
        .hero-carousel .carousel-control-next {
          width: 60px;
          opacity: 0.8;
        }
        .hero-carousel .carousel-control-prev:hover,
        .hero-carousel .carousel-control-next:hover {
          opacity: 1;
        }
        .hero-carousel .carousel-indicators button {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          margin: 0 6px;
        }
        @media (max-width: 768px) {
          .hero-carousel .carousel-item > div {
            height: 60vh !important;
            min-height: 400px !important;
          }
          .hero-carousel .display-4 {
            font-size: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}

export default HeroCarousel;
