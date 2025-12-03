import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, InputGroup, Form, Card, CardBody } from 'reactstrap';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

const AreaDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const area = location.state?.area || { name: 'MUSCAT', code: 'MCT' };
  
  const [searchTerm, setSearchTerm] = useState('');
  const [deliveryPersons, setDeliveryPersons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [userRating, setUserRating] = useState(5);

  // Mock delivery persons data
  const mockDeliveryPersons = [
    { 
      id: 1, 
      name: 'Mohammed', 
      phone: '92328867', 
      rating: 4.8, 
      visits: 124,
      area: 'MUSCAT',
      fee: '5 OMR',
      experience: '3 years'
    },
    { 
      id: 2, 
      name: 'Ibrahim', 
      phone: '91527867', 
      rating: 4.6, 
      visits: 98,
      area: 'MUSCAT',
      fee: '4.5 OMR',
      experience: '2 years'
    },
    { 
      id: 3, 
      name: 'Fahad', 
      phone: '78665421', 
      rating: 4.9, 
      visits: 156,
      area: 'MUSCAT',
      fee: '6 OMR',
      experience: '5 years'
    },
    { 
      id: 4, 
      name: 'Anas', 
      phone: '78234221', 
      rating: 4.7, 
      visits: 87,
      area: 'MUSCAT',
      fee: '5 OMR',
      experience: '2 years'
    },
    { 
      id: 5, 
      name: 'Salim', 
      phone: '92074531', 
      rating: 4.5, 
      visits: 112,
      area: 'MUSCAT',
      fee: '4 OMR',
      experience: '1 year'
    },
  ];

  // Fetch delivery persons for the area
  const fetchDeliveryPersons = () => {
    setLoading(true);
    setTimeout(() => {
      setDeliveryPersons(mockDeliveryPersons);
      setLoading(false);
    }, 500);
  };

  // Toggle favorite
  const toggleFavorite = (personId) => {
    if (favorites.includes(personId)) {
      setFavorites(favorites.filter(id => id !== personId));
    } else {
      setFavorites([...favorites, personId]);
    }
  };

  // Open rating modal
  const openRatingModal = (person) => {
    setSelectedPerson(person);
    setShowRatingModal(true);
  };

  // Submit rating
  const submitRating = () => {
    if (!selectedPerson) return;
    
    // In a real app, you would send this to your backend
    console.log(`Rating ${userRating} submitted for ${selectedPerson.name}`);
    
    // Update the local state
    setDeliveryPersons(prevPersons => 
      prevPersons.map(person => 
        person.id === selectedPerson.id 
          ? { 
              ...person, 
              rating: ((person.rating * person.visits) + userRating) / (person.visits + 1),
              visits: person.visits + 1
            } 
          : person
      )
    );
    
    setShowRatingModal(false);
    setSelectedPerson(null);
    setUserRating(5);
    alert(`Thank you for rating ${selectedPerson.name} with ${userRating} stars!`);
  };

  // Search delivery persons
  const searchPersons = () => {
    if (!searchTerm.trim()) {
      fetchDeliveryPersons();
      return;
    }
    
    const filtered = mockDeliveryPersons.filter(person =>
      person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      person.phone.includes(searchTerm)
    );
    setDeliveryPersons(filtered);
  };

  // View person details (redirect to profile page)
  const viewPersonDetails = (person) => {
    navigate(`/profile`, { state: { deliveryPerson: person } });
  };

  // Contact person
  const contactPerson = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  useEffect(() => {
    fetchDeliveryPersons();
  }, [id]);

  return (
    <Container fluid className="p-0">
      <Row className='div-row m-0'>
        <Col md='6' className='div-col m-0'>
          <div className='div-form'>
            {/* Header with Area Name */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: '#333', fontWeight: '600' }}>{area.name}</h2>
              <p style={{ color: '#666' }}>Delivery Persons Available</p>
            </div>

            {/* Search Bar */}
            <div style={{ marginBottom: '25px' }}>
              <h4 style={{ 
                textAlign: 'center', 
                color: '#444',
                marginBottom: '15px',
                fontSize: '1.1rem'
              }}>
                Search for the delivery person
              </h4>
              <Form onSubmit={(e) => { e.preventDefault(); searchPersons(); }}>
                <InputGroup style={{ 
                  borderRadius: '25px', 
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      border: '1px solid #ddd',
                      padding: '12px 20px',
                      fontSize: '1rem',
                      borderRadius: '25px 0 0 25px'
                    }}
                  />
                  <Button 
                    type="submit"
                    style={{
                      backgroundColor: '#444444',
                      border: '1px solid #444444',
                      padding: '0 25px',
                      borderRadius: '0 25px 25px 0',
                      fontWeight: '500'
                    }}
                  >
                    Search
                  </Button>
                </InputGroup>
              </Form>
            </div>

            {/* Delivery Persons List */}
            <div style={{ 
              backgroundColor: 'white',
              borderRadius: '8px',
              border: '1px solid #eee',
              padding: '15px',
              minHeight: '400px',
              marginTop: '10px'
            }}>
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Loading delivery persons...</p>
                </div>
              ) : deliveryPersons.length === 0 ? (
                <div className="text-center py-5">
                  <p>No delivery persons found in this area.</p>
                </div>
              ) : (
                <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                  {deliveryPersons.map((person) => (
                    <Card key={person.id} className="mb-3" style={{ 
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}>
                      <CardBody className="p-3">
                        <div className="d-flex justify-content-between align-items-center">
                          {/* Person Info */}
                          <div>
                            <h6 className="mb-1" style={{ fontWeight: '600', color: '#333' }}>
                              {person.name}
                            </h6>
                            <div className="d-flex align-items-center mb-2">
                              <span style={{ color: '#f39c12', marginRight: '5px' }}>⭐</span>
                              <span style={{ fontSize: '0.9rem', marginRight: '10px' }}>{person.rating.toFixed(1)}</span>
                              <span style={{ fontSize: '0.85rem', color: '#7f8c8d' }}>
                                ({person.visits} visits)
                              </span>
                            </div>
                            <div style={{ fontSize: '0.95rem', color: '#2c3e50' }}>
                              📞 {person.phone}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="d-flex gap-2">
                            <Button
                              color="primary"
                              size="sm"
                              onClick={() => contactPerson(person.phone)}
                              style={{ minWidth: '80px' }}
                            >
                              Contact
                            </Button>
                            
                            <Button
                              color="warning"
                              size="sm"
                              onClick={() => viewPersonDetails(person)}
                              style={{ minWidth: '80px' }}
                            >
                              VISIT
                            </Button>
                            
                            {/* RATING BUTTON - NEW */}
                            <Button
                              color="info"
                              size="sm"
                              onClick={() => openRatingModal(person)}
                              style={{ minWidth: '80px' }}
                            >
                              Rate
                            </Button>
                            
                            <Button
                              color={favorites.includes(person.id) ? "danger" : "secondary"}
                              size="sm"
                              onClick={() => toggleFavorite(person.id)}
                              style={{ width: '40px' }}
                            >
                              {favorites.includes(person.id) ? '❤️' : '🤍'}
                            </Button>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Back Button */}
            <div className="text-center mt-4">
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

      {/* Rating Modal */}
      {showRatingModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '10px',
            width: '90%',
            maxWidth: '400px'
          }}>
            <h4 style={{ marginBottom: '15px', color: '#333' }}>
              Rate {selectedPerson?.name}
            </h4>
            
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', marginBottom: '10px' }}>
                Current Rating: ⭐ {selectedPerson?.rating.toFixed(1)}
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>
                  Your Rating (1-5):
                </label>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setUserRating(star)}
                      style={{
                        fontSize: '2rem',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: star <= userRating ? '#f39c12' : '#ddd'
                      }}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                  Selected: {userRating} star{userRating !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <Button
                color="primary"
                onClick={submitRating}
              >
                Submit Rating
              </Button>
              <Button
                color="secondary"
                onClick={() => {
                  setShowRatingModal(false);
                  setSelectedPerson(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default AreaDetails;