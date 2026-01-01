import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useAppSelector } from '../store/hooks';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function ServicesSection() {
  const { services, isLoading } = useAppSelector((state) => state.content);

  return (
    <section 
      id="services" 
      className="py-5"
      data-testid="section-services"
    >
      <Container className="py-4">
        <div className="text-center mb-5">
          <div 
            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
            style={{
              width: '100px',
              height: '100px',
              backgroundColor: 'hsl(210, 20%, 95%)',
            }}
          >
            <i 
              className="bi bi-gear"
              style={{ fontSize: '2.5rem', color: 'hsl(210, 95%, 42%)' }}
            ></i>
          </div>
          
          <h2 
            className="display-5 fw-bold mb-3"
            style={{ 
              fontFamily: 'Poppins, sans-serif',
              color: 'hsl(210, 10%, 15%)',
            }}
            data-testid="text-services-title"
          >
            Services
          </h2>
          
          <div 
            className="mx-auto mb-4"
            style={{
              width: '60px',
              height: '4px',
              backgroundColor: 'hsl(210, 95%, 42%)',
              borderRadius: '2px',
            }}
          ></div>
          
          <p 
            className="lead mx-auto"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              color: 'hsl(210, 8%, 35%)',
              maxWidth: '700px',
            }}
          >
            We engage in all stages of product development, right from design to implementation and support.
          </p>
        </div>

        {isLoading || services.length === 0 ? (
          <div className="text-center py-5" data-testid="services-loading">
            <Spinner animation="border" variant="primary" />
            <p 
              className="mt-3"
              style={{ fontFamily: 'Inter, sans-serif', color: 'hsl(210, 8%, 45%)' }}
            >
              Loading services...
            </p>
          </div>
        ) : (
          <Row className="g-4">
            {services.map((service) => (
              <Col key={service.id} xs={12} lg={6}>
                <Card 
                  className="h-100 overflow-hidden border-0 transition-all"
                  style={{
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                  }}
                  data-testid={`card-service-${service.id}`}
                >
                  <div 
                    className="position-relative"
                    style={{
                      height: '220px',
                      background: `linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.4)), url(${service.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div 
                      className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        top: '16px',
                        right: '16px',
                        width: '64px',
                        height: '64px',
                        backgroundColor: 'hsl(210, 95%, 42%)',
                        boxShadow: '0 4px 12px rgba(29, 78, 216, 0.3)',
                      }}
                    >
                      <i 
                        className={`bi ${service.icon} text-white`}
                        style={{ fontSize: '1.75rem' }}
                      ></i>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <h3 
                      className="h4 fw-bold mb-2"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        color: 'hsl(210, 10%, 15%)',
                      }}
                      data-testid={`text-service-title-${service.id}`}
                    >
                      {service.title}
                    </h3>
                    
                    <h4 
                      className="h6 fw-semibold mb-3"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        color: 'hsl(210, 95%, 42%)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {service.subtitle}
                    </h4>
                    
                    <p 
                      className="mb-4"
                      style={{ 
                        fontFamily: 'Inter, sans-serif',
                        color: 'hsl(210, 8%, 35%)',
                        lineHeight: '1.7',
                      }}
                      data-testid={`text-service-desc-${service.id}`}
                    >
                      {service.description}
                    </p>
                    
                    <Button 
                      variant="outline" 
                      className="w-100"
                      data-testid={`button-service-learn-${service.id}`}
                    >
                      Learn More
                      <i className="bi bi-arrow-right ms-2"></i>
                    </Button>
                  </CardContent>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}

export default ServicesSection;
