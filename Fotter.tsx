import { Container, Row, Col } from 'react-bootstrap';
import { useAppSelector } from '../store/hooks';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const { contactInfo } = useAppSelector((state) => state.content);
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      id="contact"
      style={{ 
        backgroundColor: 'hsl(210, 20%, 12%)',
        color: 'white',
      }}
      data-testid="section-footer"
    >
      <Container className="py-5">
        <Row className="g-4">
          <Col xs={12} lg={4}>
            <div className="mb-4">
              <h4 
                className="fw-bold mb-4 d-flex align-items-center gap-2"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <i className="bi bi-calculator"></i>
                RAISE ABACUS
              </h4>
              <p 
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  color: 'hsl(210, 10%, 70%)',
                  lineHeight: '1.7',
                }}
              >
                Transforming education through the ancient art of abacus calculation. Building brighter futures one calculation at a time.
              </p>
              
              <div className="d-flex gap-3 mt-4">
                <a 
                  href="#" 
                  className="d-flex align-items-center justify-content-center rounded-circle text-white transition-all"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'hsl(210, 20%, 22%)',
                  }}
                  data-testid="link-social-facebook"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a 
                  href="#" 
                  className="d-flex align-items-center justify-content-center rounded-circle text-white transition-all"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'hsl(210, 20%, 22%)',
                  }}
                  data-testid="link-social-twitter"
                >
                  <i className="bi bi-twitter-x"></i>
                </a>
                <a 
                  href="#" 
                  className="d-flex align-items-center justify-content-center rounded-circle text-white transition-all"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'hsl(210, 20%, 22%)',
                  }}
                  data-testid="link-social-instagram"
                >
                  <i className="bi bi-instagram"></i>
                </a>
                <a 
                  href="#" 
                  className="d-flex align-items-center justify-content-center rounded-circle text-white transition-all"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'hsl(210, 20%, 22%)',
                  }}
                  data-testid="link-social-youtube"
                >
                  <i className="bi bi-youtube"></i>
                </a>
              </div>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={4}>
            <h5 
              className="fw-semibold mb-4"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Quick Links
            </h5>
            <ul className="list-unstyled">
              {quickLinks.map((link) => (
                <li key={link.label} className="mb-3">
                  <a 
                    href={link.href}
                    className="text-decoration-none d-flex align-items-center gap-2 transition-all"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      color: 'hsl(210, 10%, 70%)',
                    }}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    <i className="bi bi-chevron-right" style={{ fontSize: '0.75rem' }}></i>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          <Col xs={12} sm={6} lg={4}>
            <h5 
              className="fw-semibold mb-4"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Contact Info
            </h5>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex gap-3">
                <i 
                  className="bi bi-geo-alt flex-shrink-0"
                  style={{ color: 'hsl(210, 95%, 55%)', fontSize: '1.25rem' }}
                ></i>
                <span 
                  style={{ 
                    fontFamily: 'Inter, sans-serif',
                    color: 'hsl(210, 10%, 70%)',
                    lineHeight: '1.6',
                  }}
                  data-testid="text-contact-address"
                >
                  {contactInfo.address || 'Loading...'}
                </span>
              </li>
              <li className="mb-3 d-flex gap-3">
                <i 
                  className="bi bi-telephone flex-shrink-0"
                  style={{ color: 'hsl(210, 95%, 55%)', fontSize: '1.25rem' }}
                ></i>
                <span 
                  style={{ 
                    fontFamily: 'Inter, sans-serif',
                    color: 'hsl(210, 10%, 70%)',
                  }}
                  data-testid="text-contact-phone"
                >
                  {contactInfo.phone?.length > 0 ? contactInfo.phone.join(', ') : 'Loading...'}
                </span>
              </li>
              <li className="mb-3 d-flex gap-3">
                <i 
                  className="bi bi-envelope flex-shrink-0"
                  style={{ color: 'hsl(210, 95%, 55%)', fontSize: '1.25rem' }}
                ></i>
                <a 
                  href={contactInfo.email ? `mailto:${contactInfo.email}` : '#'}
                  className="text-decoration-none"
                  style={{ 
                    fontFamily: 'Inter, sans-serif',
                    color: 'hsl(210, 10%, 70%)',
                  }}
                  data-testid="link-contact-email"
                >
                  {contactInfo.email || 'Loading...'}
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>

      <div 
        className="py-3 text-center"
        style={{ 
          backgroundColor: 'hsl(210, 20%, 8%)',
          borderTop: '1px solid hsl(210, 20%, 18%)',
        }}
      >
        <Container>
          <p 
            className="mb-0"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              color: 'hsl(210, 10%, 50%)',
              fontSize: '0.875rem',
            }}
            data-testid="text-copyright"
          >
            {currentYear} Raise Abacus Academy. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;
