import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Nav, Navbar } from "react-bootstrap"; //한줄로 가능
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./component/store.js";

import About from "./component/About";
import Details from "./component/Details";
import Cart from "./component/Cart.js";

import data from "./component/data.js";

// import Container from "react-bootstrap/Container";
// import Nav from "react-bootstrap/Nav";
// import Navbar from "react-bootstrap/Navbar";

function App() {

  const navigate = useNavigate();
  const [bests] = useState(data);
  const dispatch = useDispatch();

  return (
    <div className="App">
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand onClick={() => navigate("/")}>포장마차</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate("about")}>About</Nav.Link>
            <Nav.Link onClick={() => navigate("about/information")}>
              Information
            </Nav.Link>
            <Nav.Link onClick={() => navigate("about/location")}>
              Location
            </Nav.Link>
            <Nav.Link onClick={() => navigate("cart")}>Cart</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Routes>
        <Route
          path="/"
          element={
            <Container className="wrap">
              <div className="visual_main">
                <img
                  src={process.env.PUBLIC_URL + "/images/visual_main_01.jpg"}
                  alt="비주얼 메인 이미지"
                />
              </div>

              <h2>베스트 상품</h2>
              <Row className="best_product">
                {bests.map((best, index) => {
                  return (
                    <Col className="best_box">
                      <Link to={`details/${index}`}>
                        <img
                          src={best.image}
                          style={{ width: "240px" }}
                          alt="상품 이미지"
                        />
                        <h4>{best.title}</h4>
                        <p>{best.desc}</p>
                        <p>{best.price}</p>
                      </Link>
                      <button onClick={() => {dispatch(addItem({id: best.id, image: best.image, title: best.title, count: 1}))}}>장바구니</button>
                    </Col>
                  );
                })}
              </Row>
            </Container>
          }
        />
        <Route path="about" element={<About />}>
          <Route path="information" element={<div>information</div>} />
          <Route path="location" element={<div>location</div>} />
        </Route>
        <Route path="details/:id" element={<Details bests={bests} />} />
        <Route path="cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
