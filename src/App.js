
import React from 'react';

import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <div className="App">

        {/* Navigation Bar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">
              My First React App
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Main Heading */}
        <Container className="text-center my-5">
          <h1>Welcome to My React Application</h1>
          <p className="lead">
            This is my first project using React and React-Bootstrap.
          </p>
        </Container>

        {/* Three Cards */}
        <Container>
          <div className="row g-4">

            <div className="col-md-4">
              <Card>
                <Card.Body>
                  <Card.Title>HTML</Card.Title>
                  <Card.Text>
                    HTML is used to structure the content
                    of web pages.
                  </Card.Text>
                  <Button variant="primary">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </div>

            <div className="col-md-4">
              <Card>
                <Card.Body>
                  <Card.Title>CSS</Card.Title>
                  <Card.Text>
                    CSS is used to style and design
                    web pages.
                  </Card.Text>
                  <Button variant="success">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </div>

            <div className="col-md-4">
              <Card>
                <Card.Body>
                  <Card.Title>JavaScript</Card.Title>
                  <Card.Text>
                    JavaScript adds functionality and
                    interactivity to web pages.
                  </Card.Text>
                  <Button variant="warning">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </div>

          </div>
        </Container>

      </div>
    </>
  );
}

export default App;
