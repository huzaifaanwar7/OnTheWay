// src/components/Home.js

import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Input,
  InputGroup,
  InputGroupText,
  Button,
} from "reactstrap";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import Logo from "../assets/logo.png";

// مولّد اختصار للاسم
const makeShort = (name = "") => {
  if (!name) return "";
  const words = name.trim().split(" ");
  const letters = words.map((w) => w[0].toUpperCase()).join("");
  return letters.slice(0, 5);
};

// الألوان
const colorPalette = [
  "#f66", "#69f", "#93f", "#7c5", "#c5a", "#f90",
  "#0af", "#0a7", "#8b4", "#8844ff", "#dd4477",
  "#11aabb", "#bb4455", "#22cc88", "#3399ff",
  "#cc9955", "#5566ee", "#33aa44", "#dd6633",
  "#cc33aa", "#44bbdd", "#ff5577", "#66aaff", "#22bbcc"
];

const Home = () => {
  const user = useSelector((state) => state.users?.user);
  const email = user?.email;
  const adminFlag = user?.adminFlag;
  const navigate = useNavigate();

  // ⭐ تحديد نوع المستخدم
  const isAdmin = adminFlag === "Y";

  const [searchText, setSearchText] = useState("");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState("");
  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const [editingPlaceId, setEditingPlaceId] = useState(null);
  const [editPlaceName, setEditPlaceName] = useState("");
  const [editPlaceCity, setEditPlaceCity] = useState("");

  useEffect(() => {
    if (!email) navigate("/");
  }, [email, navigate]);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await fetch("http://localhost:5000/places");
        const data = await res.json();
        setPlaces(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching places:", err);
        setPlaces([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  const handlePlaceClick = (placeId) => {
    navigate(`/place/${placeId}`);
  };

  const handleStartEdit = (place) => {
    setEditingPlaceId(place._id);
    setEditPlaceName(place.name || "");
    setEditPlaceCity(place.city || "");
  };

  const handleCancelEdit = () => {
    setEditingPlaceId(null);
    setEditPlaceName("");
    setEditPlaceCity("");
  };

  const handleSaveEdit = async () => {
    if (!editPlaceName.trim()) {
      showMessage("Place name is required.");
      return;
    }
    if (!editingPlaceId) return;

    try {
      const res = await fetch(
        `http://localhost:5000/admin/place/${editingPlaceId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            name: editPlaceName,
            city: editPlaceCity,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        showMessage(data.message || "Failed to update place.");
      } else {
        setPlaces((prev) =>
          prev.map((p) =>
            p._id === editingPlaceId
              ? data.place || { ...p, name: editPlaceName, city: editPlaceCity }
              : p
          )
        );
        showMessage("Place updated successfully.");
        handleCancelEdit();
      }
    } catch (err) {
      console.error("Error updating place:", err);
      showMessage("Server error while updating place.");
    }
  };

  const handleDeletePlace = async (placeId) => {
    if (!window.confirm("Are you sure you want to delete this place?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/admin/place/${placeId}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        showMessage(data.message || "Failed to delete place.");
      } else {
        setPlaces((prev) => prev.filter((p) => p._id !== placeId));
        if (editingPlaceId === placeId) {
          handleCancelEdit();
        }
        showMessage("Place deleted successfully.");
      }
    } catch (err) {
      console.error("Error deleting place:", err);
      showMessage("Server error while deleting place.");
    }
  };

  const filteredPlaces = places.filter((place) => {
    const q = searchText.trim().toLowerCase();
    if (q === "") return true;
    const name = place.name?.toLowerCase() || "";
    const short = makeShort(place.name).toLowerCase();
    return name.startsWith(q) || short.startsWith(q);
  });

  return (
    <div className="ontheway-page">
      <Container className="ontheway-wrapper">

        {/* الشعار */}
        <Row className="justify-content-center mt-4">
          <Col xs="12" className="text-center">
            <img src={Logo} alt="OnTheWay" className="ontheway-logo" />
          </Col>
        </Row>

        
        <Row className="justify-content-center mt-3">
          <Col xs="12" className="text-center">
            <h2 className="ontheway-title">Welcome to OnTheWay Website</h2>

            <p style={{ color: "#777", marginTop: "4px" }}>
              {isAdmin
                ? ""
                : "Browse all available places and choose the best one for your needs."
              }
            </p>

          </Col>
        </Row>

        
        {message && (
          <Row className="justify-content-center mt-2">
            <Col md="8" lg="6">
              <div
                style={{
                  backgroundColor: "#e7f4ff",
                  border: "1px solid #bcdcff",
                  color: "#0057b7",
                  padding: "10px",
                  borderRadius: "8px",
                  textAlign: "center",
                  fontWeight: "500",
                }}
              >
                {message}
              </div>
            </Col>
          </Row>
        )}

        {/* البحث */}
        <Row className="justify-content-center mt-3">
          <Col md="8" lg="6">
            <InputGroup className="ontheway-search-group">
              <Input
                placeholder="Search for a place"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <InputGroupText className="ontheway-search-icon">
                <FiSearch />
              </InputGroupText>
            </InputGroup>
          </Col>
        </Row>

        {/* القائمة */}
        <Row className="justify-content-center mt-4">
          <Col md="8" lg="6">
            <div className="ontheway-list">
              {loading ? (
                <p
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#777",
                  }}
                >
                  Loading places...
                </p>
              ) : filteredPlaces.length === 0 ? (
                <p
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#777",
                  }}
                >
                  No places found...
                </p>
              ) : (
                filteredPlaces.map((place, index) => {
                  const short = makeShort(place.name);
                  const color =
                    colorPalette[index % colorPalette.length];
                  const isEditing = editingPlaceId === place._id;

                  return (
                    <div key={place._id}>
                      <div
                        className="ontheway-list-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePlaceClick(place._id)}
                      >
                        <div
                          className="ontheway-place-icon"
                          style={{ backgroundColor: color }}
                        >
                          <span>{short}</span>
                        </div>
                        <div className="ontheway-place-name">
                          {place.name}
                          {place.city && (
                            <span
                              style={{
                                display: "block",
                                fontSize: "0.8rem",
                                color: "#777",
                              }}
                            >
                              {place.city}
                            </span>
                          )}

                          {/* أزرار الأدمن */}
                          {isAdmin && (
                            <div style={{ marginTop: "8px" }}>
                              <Button
                                size="sm"
                                color="warning"
                                className="me-2"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleStartEdit(place);
                                }}
                              >
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                color="danger"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeletePlace(place._id);
                                }}
                              >
                                Delete
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* خاص بالأدمن فقط */}
                      {isAdmin && isEditing && (
                        <div
                          style={{
                            border: "1px solid #ddd",
                            borderRadius: "10px",
                            padding: "12px",
                            margin: "8px 0 16px 0",
                            backgroundColor: "#fafafa",
                          }}
                        >
                          <Row>
                            <Col md="6" className="mb-2">
                              <label
                                style={{
                                  fontSize: "0.85rem",
                                  marginBottom: "4px",
                                }}
                              >
                                Place Name
                              </label>
                              <Input
                                value={editPlaceName}
                                onChange={(e) =>
                                  setEditPlaceName(e.target.value)
                                }
                              />
                            </Col>
                            <Col md="6" className="mb-2">
                              <label
                                style={{
                                  fontSize: "0.85rem",
                                  marginBottom: "4px",
                                }}
                              >
                                City / Description
                              </label>
                              <Input
                                value={editPlaceCity}
                                onChange={(e) =>
                                  setEditPlaceCity(e.target.value)
                                }
                              />
                            </Col>
                          </Row>
                          <div style={{ marginTop: "8px" }}>
                            <Button
                              size="sm"
                              color="primary"
                              className="me-2"
                              onClick={handleSaveEdit}
                            >
                              Save
                            </Button>
                            <Button
                              size="sm"
                              color="secondary"
                              onClick={handleCancelEdit}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
