import React, { Fragment, useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import '../../assets/css/bootstrap.min.css';
import Logo from '../../assets/images/logo.webp';
import './NavbarTop.css';

const navLinks = [
  { display: 'Home', url: '#home' },
  { display: 'About', url: '#about' },
  { display: 'Services', url: '#service' },
  { display: 'Portfolio', url: '#portfolio' },
  { display: 'Contact', url: '#contact' },
];

const NavbarTop = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Fragment>
      <header className="header">
        <Navbar fixed="top" expand="lg" className={`${sticky ? 'navbarbg shadow-sm' : ''}`}>
          <Container>
            <Navbar.Brand className="logo" href="#home">
              <img src={Logo} alt="Logo" className="img-fluid" />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="responsive-navbar-nav" className="navtoggle" />
            <Navbar.Collapse id="responsive-navbar-nav">
              <Nav className="ms-auto menu">
                {navLinks.map((item, index) => (
                  <Nav.Link
                    href={item.url}
                    key={index}
                    className="text-white"
                  >
                    {item.display}
                  </Nav.Link>
                ))}
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>
    </Fragment>
  );
};

export default NavbarTop;
