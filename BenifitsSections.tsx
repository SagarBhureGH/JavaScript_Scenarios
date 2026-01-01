import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useAppSelector } from '../store/hooks';
import { Card, CardContent } from '@/components/ui/card';

export function BenefitsSection() {
  const { benefits, isLoading } = useAppSelector((state) => state.content);

  return (
    <section 
      id="benefits" 
      className="py-5"
      style={{ backgroundColor: 'hsl(210, 20%, 98%)' }}
      data-testid="section-benefits"
    >
      <Container className="py-4">
        <div className="text-center mb-5">
          <div 
            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
            style={{
              width: '100px',
              height: '100px',
              backgroundColor: 'white',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
            }}
          >
            <i 
              className="bi bi-bar-chart-line"
              style={{ fontSize: '2.5rem', color: 'hsl(210, 95%, 42%)' }}
            ></i>
          </div>
          
          <h2 
            className="display-5 fw-bold mb-3"
            style={{ 
              fontFamily: 'Poppins, sans-serif',
              color: 'hsl(210, 10%, 15%)',
            }}
            data-testid="text-benefits-title"
          >
            Benefits of Learning Abacus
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
        </div>

        {isLoading || benefits.length === 0 ? (
          <div className="text-center py-5" data-testid="benefits-loading">
            <Spinner animation="border" variant="primary" />
            <p 
              className="mt-3"
              style={{ fontFamily: 'Inter, sans-serif', color: 'hsl(210, 8%, 45%)' }}
            >
              Loading benefits...
            </p>
          </div>
        ) : (
          <Row className="g-4">
            {benefits.map((benefit) => (
              <Col key={benefit.id} xs={12} sm={6} lg={4}>
                <Card 
                  className="h-100 text-center border-0 transition-all"
                  style={{
                    boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
                  }}
                  data-testid={`card-benefit-${benefit.id}`}
                >
                  <CardContent className="p-4">
                    <div 
                      className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
                      style={{
                        width: '80px',
                        height: '80px',
                        backgroundColor: 'hsl(210, 100%, 97%)',
                      }}
                    >
                      <i 
                        className={`bi ${benefit.icon}`}
                        style={{ fontSize: '2rem', color: 'hsl(210, 95%, 42%)' }}
                      ></i>
                    </div>
                    
                    <h3 
                      className="h5 fw-semibold mb-3"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        color: 'hsl(210, 10%, 15%)',
                      }}
                      data-testid={`text-benefit-title-${benefit.id}`}
                    >
                      {benefit.title}
                    </h3>
                    
                    <p 
                      className="mb-0"
                      style={{ 
                        fontFamily: 'Inter, sans-serif',
                        color: 'hsl(210, 8%, 45%)',
                        lineHeight: '1.6',
                      }}
                      data-testid={`text-benefit-desc-${benefit.id}`}
                    >
                      {benefit.description}
                    </p>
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

export default BenefitsSection;
