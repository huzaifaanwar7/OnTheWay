import React from "react";
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";
import { useNavigate, useLocation } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get delivery person data if coming from area details page
  const deliveryPerson = location.state?.deliveryPerson;
  
  // Use delivery person data if available, otherwise use default user data
  const displayData = deliveryPerson || {
    name: "Mohammed",
    phone: "92328867",
    email: "Mohammed@gmail.com",
    location: "AL-Mubaila",
    rating: 4.8,
    fee: "5 OMR",
    experience: "3 years",
    visits: 124
  };

  return (
    <Container fluid className="p-0">
      <Row className='div-row m-0'>
        <Col md='6' className='div-col m-0'>
          <div className='div-form'>
            {/* Title */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: '#333', fontWeight: '600' }}>Profile</h2>
              {deliveryPerson && (
                <p style={{ color: '#666', marginTop: '5px' }}>
                  Delivery Person Details
                </p>
              )}
            </div>

            {/* Profile Card */}
            <Card style={{ 
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              marginBottom: '20px'
            }}>
              <CardBody className="text-center">
                {/* Profile Picture */}
                <div style={{ 
                  width: "100px", 
                  height: "100px", 
                  borderRadius: "50%",
                  backgroundColor: "#f0f0f0",
                  margin: "0 auto 15px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "3px solid #fff",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
                  overflow: "hidden"
                }}>
                  <div style={{ 
                    fontSize: "40px", 
                    color: "#666" 
                  }}>
                    👤
                  </div>
                </div>

                {/* Name */}
                <h4 style={{ 
                  marginBottom: "5px",
                  fontWeight: "600",
                  color: "#333"
                }}>
                  {displayData.name}
                </h4>

                {/* Rating for delivery persons */}
                {displayData.rating && (
                  <div style={{ 
                    display: "inline-flex", 
                    alignItems: "center", 
                    backgroundColor: "#fff8e1",
                    padding: "3px 12px",
                    borderRadius: "20px",
                    fontSize: "0.9rem",
                    fontWeight: "500",
                    color: "#ff9800",
                    marginBottom: "15px"
                  }}>
                    ⭐ {displayData.rating} Rating
                  </div>
                )}

                {/* Profile Details */}
                <div style={{ 
                  marginTop: "15px", 
                  textAlign: "left",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "8px",
                  padding: "15px",
                  border: "1px solid #eee"
                }}>
                  {/* Phone Number */}
                  <div style={{ 
                    marginBottom: "15px", 
                    paddingBottom: "12px", 
                    borderBottom: "1px solid #e0e0e0",
                    display: "flex",
                    alignItems: "center"
                  }}>
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      backgroundColor: "#4CAF50",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "10px",
                      color: "white",
                      fontSize: "14px",
                      flexShrink: 0
                    }}>
                      📞
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ 
                        fontSize: "13px", 
                        color: "#777", 
                        marginBottom: "2px" 
                      }}>
                        Phone Number
                      </div>
                      <div style={{ 
                        fontSize: "15px", 
                        fontWeight: "500", 
                        color: "#333" 
                      }}>
                        {displayData.phone}
                      </div>
                    </div>
                  </div>
                  
                  {/* Email */}
                  {displayData.email && (
                    <div style={{ 
                      marginBottom: "15px", 
                      paddingBottom: "12px", 
                      borderBottom: "1px solid #e0e0e0",
                      display: "flex",
                      alignItems: "center"
                    }}>
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "#2196F3",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: "10px",
                        color: "white",
                        fontSize: "14px",
                        flexShrink: 0
                      }}>
                        ✉️
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          fontSize: "13px", 
                          color: "#777", 
                          marginBottom: "2px" 
                        }}>
                          Email
                        </div>
                        <div style={{ 
                          fontSize: "15px", 
                          fontWeight: "500", 
                          color: "#333" 
                        }}>
                          {displayData.email}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Location/Area */}
                  <div style={{ 
                    marginBottom: displayData.fee ? "15px" : "0", 
                    paddingBottom: displayData.fee ? "12px" : "0", 
                    borderBottom: displayData.fee ? "1px solid #e0e0e8" : "none",
                    display: "flex",
                    alignItems: "center"
                  }}>
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      backgroundColor: "#FF9800",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "10px",
                      color: "white",
                      fontSize: "14px",
                      flexShrink: 0
                    }}>
                      📍
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ 
                        fontSize: "13px", 
                        color: "#777", 
                        marginBottom: "2px" 
                      }}>
                        {deliveryPerson ? "Service Area" : "Location"}
                      </div>
                      <div style={{ 
                        fontSize: "15px", 
                        fontWeight: "500", 
                        color: "#333" 
                      }}>
                        {displayData.location}
                      </div>
                    </div>
                  </div>

                  {/* Service Fee (for delivery persons) */}
                  {displayData.fee && (
                    <div style={{ 
                      marginBottom: displayData.experience ? "15px" : "0", 
                      paddingBottom: displayData.experience ? "12px" : "0", 
                      borderBottom: displayData.experience ? "1px solid #e0e0e0" : "none",
                      display: "flex",
                      alignItems: "center"
                    }}>
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "#9C27B0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: "10px",
                        color: "white",
                        fontSize: "14px",
                        flexShrink: 0
                      }}>
                        💰
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          fontSize: "13px", 
                          color: "#777", 
                          marginBottom: "2px" 
                        }}>
                          Service Fee
                        </div>
                        <div style={{ 
                          fontSize: "15px", 
                          fontWeight: "500", 
                          color: "#333" 
                        }}>
                          {displayData.fee}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Experience (for delivery persons) */}
                  {displayData.experience && (
                    <div style={{ 
                      display: "flex",
                      alignItems: "center"
                    }}>
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "#795548",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: "10px",
                        color: "white",
                        fontSize: "14px",
                        flexShrink: 0
                      }}>
                        ⏳
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          fontSize: "13px", 
                          color: "#777", 
                          marginBottom: "2px" 
                        }}>
                          Experience
                        </div>
                        <div style={{ 
                          fontSize: "15px", 
                          fontWeight: "500", 
                          color: "#333" 
                        }}>
                          {displayData.experience}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action buttons for delivery persons */}
                {deliveryPerson && (
                  <div className="mt-4 d-flex justify-content-center gap-3">
                    <Button 
                      color="primary"
                      onClick={() => window.location.href = `tel:${displayData.phone}`}
                      style={{ padding: "8px 20px", fontSize: "0.95rem" }}
                    >
                      📞 Contact Now
                    </Button>
                    <Button 
                      color="success"
                      onClick={() => navigate(`/order`, { state: { deliveryPerson: displayData } })}
                      style={{ padding: "8px 20px", fontSize: "0.95rem" }}
                    >
                      🚚 Hire for Delivery
                    </Button>
                  </div>
                )}
              </CardBody>
            </Card>

            {/* Back Button */}
            <div className="text-center">
              <Button
                color="dark"
                onClick={() => navigate(-1)}
                style={{ width: '100px' }}
              >
                Back
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;