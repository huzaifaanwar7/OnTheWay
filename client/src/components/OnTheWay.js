import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button } from 'reactstrap';
import Logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';

const OnTheWay = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Mock data for when DB is not connected
  const mockAreas = [
    { _id: '1', name: 'MUSCAT',  },
    { _id: '2', name: 'BARKA',  },
    { _id: '3', name: 'DHAAR',  },
    { _id: '4', name: 'SALALAH', },
    { _id: '5', name: 'NIZWA', },
    { _id: '6', name: 'SUR',  },
    { _id: '7', name: 'SEEB',  },
    { _id: '8', name: 'IBRA', },
  ];

  // Fetch areas from backend API
  const fetchAreas = async () => {
    try {
      setLoading(true);
      // Using mock data for now
      setAreas(mockAreas);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching areas:', err);
      setError('Failed to load areas');
      setAreas(mockAreas);
      setLoading(false);
    }
  };

  // Search areas
  const searchAreas = async () => {
    if (!searchTerm.trim()) {
      fetchAreas();
      return;
    }

    try {
      setLoading(true);
      const filteredAreas = mockAreas.filter(area =>
        area.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        area.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setAreas(filteredAreas);
      setLoading(false);
    } catch (err) {
      console.error('Error searching areas:', err);
      setError('Search failed');
      setLoading(false);
    }
  };

  // Handle search form submit
  const handleSearch = (e) => {
    e.preventDefault();
    searchAreas();
  };

  // Handle area click
  const handleAreaClick = (area) => {
    navigate(`/area/${area._id}`, { state: { area } });
  };

  useEffect(() => {
    fetchAreas();
  }, []);

  return (
    <Container fluid className="p-0">
      <Row className='div-row m-0'>
        <Col md='6' className='div-col m-0'>
          <div className='div-form'>
            {/* Logo - Same as Login page */}
            <div>
              <img
                alt='Logo'
                className='img-fluid rounded mx-auto d-block'
                src={Logo}
                style={{ maxHeight: '100px', marginBottom: '20px' }}
              />
            </div>

            {/* Welcome Title */}
            <h1 style={{ 
              textAlign: 'center',
              fontSize: '2rem', 
              fontWeight: '700', 
              color: '#333',
              marginBottom: '10px'
            }}>
              ONTHEWAY
            </h1>
            <p style={{ 
              textAlign: 'center',
              fontSize: '1rem', 
              color: '#666',
              marginBottom: '30px'
            }}>
              Welcome to OnTheWay Website
            </p>

            {/* Search Bar */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ 
                textAlign: 'center', 
                color: '#444',
                marginBottom: '15px',
                fontSize: '1.2rem'
              }}>
                Search for the Area
              </h3>
              <Form onSubmit={handleSearch}>
                <InputGroup style={{ 
                  borderRadius: '25px', 
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search for the Area"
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

            {/* Areas List */}
            <div style={{ 
              backgroundColor: 'white',
              borderRadius: '8px',
              border: '1px solid #eee',
              padding: '20px',
              minHeight: '300px',
              marginTop: '20px'
            }}>
              <h4 style={{ 
                textAlign: 'center', 
                color: '#444',
                marginBottom: '20px',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                Available Areas
              </h4>
              
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Loading areas...</p>
                </div>
              ) : error ? (
                <div className="text-center py-5 text-danger">
                  <p>{error}</p>
                  <Button color="primary" onClick={fetchAreas}>
                    Retry
                  </Button>
                </div>
              ) : areas.length === 0 ? (
                <div className="text-center py-5">
                  <p>No areas found. Try a different search.</p>
                </div>
              ) : (
                <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                  {areas.map((area) => (
                    <button
                      key={area._id}
                      type="button"
                      onClick={() => handleAreaClick(area)}
                      style={{
                        width: '100%',
                        border: '1px solid #eee',
                        padding: '15px',
                        fontSize: '1rem',
                        fontWeight: '500',
                        color: '#333',
                        backgroundColor: '#f9f9f9',
                        cursor: 'pointer',
                        marginBottom: '8px',
                        borderRadius: '5px',
                        textAlign: 'left',
                        display: 'block',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#f0f0f0';
                        e.target.style.borderColor = '#ddd';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = '#f9f9f9';
                        e.target.style.borderColor = '#eee';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: '600' }}>{area.name}</span>
                        <span style={{ 
                          fontSize: '0.85rem', 
                          color: '#666',
                          backgroundColor: '#e9e9e9',
                          padding: '3px 10px',
                          borderRadius: '12px'
                        }}>
                          {area.code}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default OnTheWay;