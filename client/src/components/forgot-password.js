import { Container, Row, Col, FormGroup, Label, Input, Button } from "reactstrap";
import { useState } from "react";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = () => {
        // 👉 Send this email to backend if you want real reset
        console.log("Reset link to:", email);
        alert("If this email exists, a password reset link will be sent.");
    };

    return (
        <Container fluid className="p-0">
            <Row className="div-row m-0">
                <Col md="6" className="div-col m-0">
                    <form className="div-form">
                        <h3 className="text-center mb-4">Forgot Password</h3>

                        <FormGroup>
                            <Label>Email Address</Label>
                            <Input
                                type="email"
                                placeholder="Enter your registered email..."
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-control"
                            />
                        </FormGroup>

                        <FormGroup>
                            <Button
                                color="dark"
                                className="form-control"
                                onClick={handleSubmit}
                            >
                                Send Reset Link
                            </Button>
                        </FormGroup>

                        <FormGroup className="text-center">
                            <Label>
                                Back to <a href="/">Login</a>
                            </Label>
                        </FormGroup>
                    </form>
                </Col>
            </Row>
        </Container>
    );
};

export default ForgotPassword;