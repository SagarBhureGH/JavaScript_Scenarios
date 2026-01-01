import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useAppSelector } from '../store/hooks';

export function AboutSection() {
  const { aboutText, isLoading } = useAppSelector((state) => state.content);

  return (
    <section 
      id="about" 
      className="py-5"
      style={{ backgroundColor: 'hsl(210, 20%, 98%)' }}
      data-testid="section-about"
    >
      <Container className="py-4">
        <Row className="align-items-center g-5">
          <Col xs={12} lg={6} className="text-center">
            <div 
              className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
              style={{
                width: '120px',
                height: '120px',
                backgroundColor: 'hsl(210, 95%, 42%)',
                boxShadow: '0 8px 24px rgba(29, 78, 216, 0.25)',
              }}
            >
              <i 
                className="bi bi-info-circle text-white"
                style={{ fontSize: '3.5rem' }}
              ></i>
            </div>
          </Col>
          
          <Col xs={12} lg={6}>
            <div className="text-center text-lg-start">
              <h2 
                className="display-5 fw-bold mb-4"
                style={{ 
                  fontFamily: 'Poppins, sans-serif',
                  color: 'hsl(210, 10%, 15%)',
                }}
                data-testid="text-about-title"
              >
                Who Are We?
              </h2>
              
              <div 
                className="mx-auto mx-lg-0 mb-4"
                style={{
                  width: '60px',
                  height: '4px',
                  backgroundColor: 'hsl(210, 95%, 42%)',
                  borderRadius: '2px',
                }}
              ></div>
              
              {isLoading || !aboutText ? (
                <div className="py-3" data-testid="about-loading">
                  <Spinner animation="border" variant="primary" size="sm" />
                  <span 
                    className="ms-2"
                    style={{ fontFamily: 'Inter, sans-serif', color: 'hsl(210, 8%, 45%)' }}
                  >
                    Loading...
                  </span>
                </div>
              ) : (
                <>
                  <p 
                    className="lead"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      color: 'hsl(210, 8%, 35%)',
                      lineHeight: '1.8',
                      maxWidth: '600px',
                    }}
                    data-testid="text-about-content"
                  >
                    {aboutText}
                  </p>

                  <div className="d-flex flex-wrap gap-4 justify-content-center justify-content-lg-start mt-4">
                    <div className="text-center">
                      <div 
                        className="fw-bold display-6"
                        style={{ color: 'hsl(210, 95%, 42%)', fontFamily: 'Poppins, sans-serif' }}
                        data-testid="text-stat-years"
                      >
                        15+
                      </div>
                      <div style={{ color: 'hsl(210, 8%, 45%)', fontFamily: 'Inter, sans-serif' }}>
                        Years Experience
                      </div>
                    </div>
                    <div className="text-center">
                      <div 
                        className="fw-bold display-6"
                        style={{ color: 'hsl(210, 95%, 42%)', fontFamily: 'Poppins, sans-serif' }}
                        data-testid="text-stat-trainers"
                      >
                        560+
                      </div>
                      <div style={{ color: 'hsl(210, 8%, 45%)', fontFamily: 'Inter, sans-serif' }}>
                        Trained Trainers
                      </div>
                    </div>
                    <div className="text-center">
                      <div 
                        className="fw-bold display-6"
                        style={{ color: 'hsl(210, 95%, 42%)', fontFamily: 'Poppins, sans-serif' }}
                        data-testid="text-stat-students"
                      >
                        90K+
                      </div>
                      <div style={{ color: 'hsl(210, 8%, 45%)', fontFamily: 'Inter, sans-serif' }}>
                        Students Benefited
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default AboutSection;
