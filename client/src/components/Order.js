import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardText,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { clearSelectedDelegate } from "../features/SelectedDelegateSlice";

const Order = () => {
  const email = useSelector((state) => state.users?.user?.email);
  const selectedDelegate = useSelector(
    (state) => state.selectedDelegate?.delegate
  );
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [location, setLocation] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [error, setError] = useState("");

  // useEffect(() => {
  //   if (!email) navigate("/");
  // }, [email, navigate]);

  if (!selectedDelegate) {
    return (
      <div className="ontheway-page">
        <Container className="ontheway-wrapper mt-4">
          <Row>
            <Col className="text-center">
              <h2 className="ontheway-title">Order / Checkout</h2>
              <p style={{ marginTop: "8px" }}>
                No delegate selected. Please choose a delegate first.
              </p>
              <Link to="/home">← Back to Home</Link>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  const handleConfirmOrder = () => {
    if (!location.trim()) {
      setError("Please enter your location.");
      return;
    }

    setError("");

    alert(
      `Your order has been confirmed!\n\nDelegate: ${selectedDelegate.name}\nLocation: ${location}\nPayment Method: ${paymentMethod.toUpperCase()}`
    );

    dispatch(clearSelectedDelegate());
    navigate("/home");
  };

  return (
    <div className="ontheway-page">
      <Container className="ontheway-wrapper mt-4">
        <Row>
          <Col className="text-center">
            <h2 className="ontheway-title">Order / Checkout</h2>
            <p style={{ color: "#666", marginTop: "8px" }}>
              Review your selected delegate and fill in your details.
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center mt-4">
          <Col md="8" lg="6">
            <Card>
              <CardBody className="text-center">
                <img
                  src={selectedDelegate.avatar}
                  alt={selectedDelegate.name}
                  style={{
                    width: "90px",
                    height: "90px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: "12px",
                  }}
                />
                <h4 style={{ marginBottom: "8px" }}>{selectedDelegate.name}</h4>

                <CardText style={{ marginBottom: "4px" }}>
                  📍 {selectedDelegate.placeName}
                </CardText>
                <CardText style={{ marginBottom: "4px" }}>
                  📞 {selectedDelegate.phone}
                </CardText>
                <CardText style={{ marginBottom: "10px", fontWeight: "600" }}>
                  💰 {selectedDelegate.fee}
                </CardText>

                <Form style={{ textAlign: "left", marginTop: "16px" }}>
                  <FormGroup>
                    <Label>Customer Location (Your address / location)</Label>
                    <Input
                      type="text"
                      placeholder="e.g. Al Khoud, street 123, near the mall"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </FormGroup>

                  <FormGroup style={{ marginTop: "12px" }}>
                    <Label>Payment Method</Label>
                    <Input
                      type="select"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                      <option value="cash">Cash on Delivery</option>
                      <option value="card">Credit / Debit Card</option>
                      <option value="wallet">Wallet / Online Payment</option>
                    </Input>
                  </FormGroup>

                  {error && (
                    <div
                      style={{
                        marginTop: "10px",
                        color: "#b00020",
                        fontWeight: "500",
                        fontSize: "0.9rem",
                      }}
                    >
                      {error}
                    </div>
                  )}

                  <div style={{ marginTop: "20px", textAlign: "center" }}>
                    <Button color="primary" onClick={handleConfirmOrder}>
                      Confirm Order
                    </Button>
                  </div>

                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Link to="/home">← Change delegate</Link>
                  </div>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Order;
