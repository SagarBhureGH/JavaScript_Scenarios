import { useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setIsScrolled, setMobileMenuOpen } from '../store/slices/uiSlice';

const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'benefits', label: 'Benefits', href: '#benefits' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const dispatch = useAppDispatch();
  const { isScrolled, isMobileMenuOpen } = useAppSelector((state) => state.ui);

  useEffect(() => {
    const handleScroll = () => {
      dispatch(setIsScrolled(window.scrollY > 50));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const handleNavClick = () => {
    dispatch(setMobileMenuOpen(false));
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`transition-all duration-300 ${
        isScrolled
          ? 'bg-white dark:bg-gray-900 shadow-md py-2'
          : 'bg-transparent py-3'
      }`}
      style={{
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
      }}
      data-testid="nav-main"
    >
      <Container>
        <Navbar.Brand 
          href="#home" 
          className="d-flex align-items-center gap-2"
          data-testid="link-brand"
        >
          <span 
            className="fw-bold fs-4"
            style={{ 
              fontFamily: 'Poppins, sans-serif',
              color: isScrolled ? 'hsl(210, 95%, 42%)' : '#fff',
              textShadow: isScrolled ? 'none' : '0 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            <i className="bi bi-calculator me-2"></i>
            RAISE ABACUS
          </span>
        </Navbar.Brand>

        <Navbar.Toggle 
          aria-controls="navbar-nav"
          onClick={() => dispatch(setMobileMenuOpen(!isMobileMenuOpen))}
          className={isScrolled ? '' : 'navbar-dark'}
          data-testid="button-nav-toggle"
        />

        <Navbar.Collapse id="navbar-nav" in={isMobileMenuOpen}>
          <Nav className="ms-auto align-items-center gap-1">
            {navLinks.map((link) => (
              <Nav.Link
                key={link.id}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2 rounded-2 fw-medium transition-all"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  color: isScrolled ? 'hsl(210, 8%, 35%)' : '#fff',
                  textShadow: isScrolled ? 'none' : '0 1px 2px rgba(0,0,0,0.3)',
                }}
                data-testid={`link-nav-${link.id}`}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
