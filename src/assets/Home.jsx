import Carousel from "react-bootstrap/Carousel";
import Img1 from "./download.jpg";
import Contact from "./Contact";

function UncontrolledExample() {
  return (
    <div>
      <Carousel>
        <Carousel.Item>
          <img src={Img1} width={1200} height={450}></img>
          <Carousel.Caption>
            <h3>First slide label</h3>
            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <Carousel.Caption>
            <h3>Second slide label</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <Carousel.Caption>
            <h3>Third slide label</h3>
            <p>
              Praesent commodo cursus magna, vel scelerisque nisl consectetur.
            </p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
      <Contact />
    </div>
  );
}

export default UncontrolledExample;
