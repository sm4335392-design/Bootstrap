import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import React from 'react';
import hero from '../pages/hero.png'; // path apne folder structure ke mutabiq rakhein

function Home() {
  return (
    <>
      <h1>i am home</h1>

      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src={hero} />
        <Card.Body>
          <Card.Title>Card Title</Card.Title>
          <Card.Text>
            Some quick example text.
          </Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>
    </>
  );
}

export default Home;