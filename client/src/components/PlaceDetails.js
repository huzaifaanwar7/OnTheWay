// src/components/PlaceDetails.js
import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Button,
} from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";

import { addFavorite } from "../features/FavoriteSlice";
import { setSelectedDelegate } from "../features/SelectedDelegateSlice";

// دالة لإظهار النجوم
const renderStars = (rating) => {
  const fullStars = Math.round(rating || 0);
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span
        key={i}
        style={{
          color: i <= fullStars ? "#ffc107" : "#ddd",
          fontSize: "1rem",
        }}
      >
        ★
      </span>
    );
  }
  return stars;
};

const PlaceDetails = () => {
  const { id } = useParams(); // place _id from URL

  const user = useSelector((state) => state.users?.user);
  const email = user?.email;
  const adminFlag = user?.adminFlag;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [place, setPlace] = useState(null);
  const [delegates, setDelegates] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedDelegateId, setSelectedDelegateId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [editingDelegateId, setEditingDelegateId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editFee, setEditFee] = useState("");
  const [editRating, setEditRating] = useState("4.5");
  const [editAvatar, setEditAvatar] = useState("");

  useEffect(() => {
    if (!email) navigate("/");
  }, [email, navigate]);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  // جلب المكان + مندوبين المكان
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const placesRes = await fetch("http://localhost:5000/places");
        const placesData = await placesRes.json();
        const allPlaces = Array.isArray(placesData) ? placesData : [];

        const foundPlace = allPlaces.find((p) => p._id === id);
        setPlace(foundPlace || null);

        if (foundPlace && foundPlace.name) {
          const delegatesRes = await fetch(
            `http://localhost:5000/delegates/${encodeURIComponent(
              foundPlace.name
            )}`
          );
          const delegatesData = await delegatesRes.json();
          setDelegates(Array.isArray(delegatesData) ? delegatesData : []);
        } else {
          setDelegates([]);
        }
      } catch (err) {
        console.error("Error fetching place or delegates:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddFavorite = (delegate) => {
    if (!place) return;
    dispatch(
      addFavorite({
        id: delegate._id,
        name: delegate.name,
        phone: delegate.phone,
        fee: delegate.fee,
        rating: delegate.rating,
        avatar: delegate.avatar,
        placeId: place._id,
        placeName: place.name,
      })
    );
    showMessage(`⭐ ${delegate.name} added to favorites!`);
  };

  const handleSelectDelegate = (delegate) => {
    if (!place) return;
    dispatch(
      setSelectedDelegate({
        id: delegate._id,
        name: delegate.name,
        phone: delegate.phone,
        fee: delegate.fee,
        rating: delegate.rating,
        avatar: delegate.avatar,
        placeId: place._id,
        placeName: place.name,
      })
    );
    setSelectedDelegateId(delegate._id);
    navigate("/order");
  };

  // --------- Admin edit on this page (اختياري للأدمن) ---------
  const startEditDelegate = (d) => {
    setEditingDelegateId(d._id);
    setEditName(d.name || "");
    setEditPhone(d.phone || "");
    setEditFee(d.fee != null ? String(d.fee) : "");
    setEditRating(d.rating != null ? String(d.rating) : "4.5");
    setEditAvatar(d.avatar || "");
  };

  const cancelEditDelegate = () => {
    setEditingDelegateId(null);
    setEditName("");
    setEditPhone("");
    setEditFee("");
    setEditRating("4.5");
    setEditAvatar("");
  };

  const saveDelegateChanges = async () => {
    if (!editingDelegateId || !place) return;
    if (!editName.trim() || !editPhone.trim() || !editFee) {
      showMessage("Please fill all delegate required fields.");
      return;
    }

    const payload = {
      email,
      name: editName,
      phone: editPhone,
      fee: Number(editFee),
      rating: Number(editRating),
      avatar: editAvatar,
      place: place.name,
    };

    try {
      const res = await fetch(
        `http://localhost:5000/admin/delegate/${editingDelegateId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        showMessage(data.message || "Failed to update delegate.");
      } else {
        setDelegates((prev) =>
          prev.map((d) =>
            d._id === editingDelegateId
              ? data.delegate || { ...d, ...payload }
              : d
          )
        );
        showMessage("Delegate updated successfully.");
        cancelEditDelegate();
      }
    } catch (err) {
      console.error("Error updating delegate:", err);
      showMessage("Server error while updating delegate.");
    }
  };

  const deleteDelegate = async (delegateId) => {
    if (!window.confirm("Are you sure you want to delete this delegate?"))
      return;

    try {
      const res = await fetch(
        `http://localhost:5000/admin/delegate/${delegateId}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        showMessage(data.message || "Failed to delete delegate.");
      } else {
        setDelegates((prev) => prev.filter((d) => d._id !== delegateId));
        if (editingDelegateId === delegateId) {
          cancelEditDelegate();
        }
        showMessage("Delegate deleted successfully.");
      }
    } catch (err) {
      console.error("Error deleting delegate:", err);
      showMessage("Server error while deleting delegate.");
    }
  };

  // ------------------------------------------------------------

  if (loading) {
    return (
      <div className="ontheway-page">
        <Container className="ontheway-wrapper mt-5">
          <Row>
            <Col className="text-center">
              <p>Loading place details...</p>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  if (!place) {
    return (
      <div className="ontheway-page">
        <Container className="ontheway-wrapper mt-5">
          <Row>
            <Col className="text-center">
              <p>Place not found.</p>
              <Link to="/home">Back to Home</Link>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  const sortedDelegates = [...delegates].sort(
    (a, b) => (a.fee || 0) - (b.fee || 0)
  );

  return (
    <div className="ontheway-page">
      <Container className="ontheway-wrapper mt-4">
        <Row className="mb-3">
          <Col>
            <Link to="/home" style={{ textDecoration: "none" }}>
              ← Back to Home
            </Link>
          </Col>
        </Row>

        <Row className="mb-2">
          <Col>
            <h2 className="ontheway-title">
              Delivery Delegates for {place.name}
            </h2>
            {place.city && (
              <p style={{ color: "#666", marginBottom: "4px" }}>
                Area: {place.city}
              </p>
            )}
            <p style={{ color: "#666", marginBottom: "4px" }}>
              Delegates are <b>sorted by lowest delivery fee</b>.
            </p>
          </Col>
        </Row>

        {message && (
          <Row className="mb-3">
            <Col>
              <div
                style={{
                  backgroundColor: "#e7f4ff",
                  border: "1px solid #bcdcff",
                  color: "#0057b7",
                  padding: "12px",
                  borderRadius: "8px",
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
                {message}
              </div>
            </Col>
          </Row>
        )}

        <Row>
          {sortedDelegates.length === 0 ? (
            <Col>
              <p>No delegates configured for this area yet.</p>
            </Col>
          ) : (
            sortedDelegates.map((d, index) => {
              const isEditing = editingDelegateId === d._id;
              return (
                <Col md="4" key={d._id} className="mb-3">
                  <Card
                    style={
                      d._id === selectedDelegateId
                        ? {
                            border: "2px solid #0057b7",
                            boxShadow: "0 0 10px rgba(0, 87, 183, 0.2)",
                          }
                        : {}
                    }
                  >
                    <CardBody className="text-center">
                      <img
                        src={
                          d.avatar ||
                          "https://via.placeholder.com/80?text=Avatar"
                        }
                        alt={d.name}
                        style={{
                          width: "80px",
                          height: "80px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          marginBottom: "10px",
                        }}
                      />

                      <CardTitle tag="h5">{d.name}</CardTitle>

                      <div style={{ marginBottom: "6px" }}>
                        {renderStars(d.rating)}
                        <span
                          style={{
                            marginLeft: "6px",
                            fontSize: "0.9rem",
                            color: "#555",
                          }}
                        >
                          {(Number(d.rating) || 0).toFixed(1)} / 5
                        </span>
                      </div>

                      <CardText style={{ marginBottom: "4px" }}>
                        📞 {d.phone}
                      </CardText>

                      <CardText style={{ fontWeight: "600" }}>
                        💰 Delivery Fee:{" "}
                        {d.fee?.toFixed ? d.fee.toFixed(3) : `${d.fee} OMR`}
                      </CardText>

                      {index === 0 && (
                        <span
                          style={{
                            backgroundColor: "#e6f7e9",
                            color: "#1f7a3b",
                            padding: "4px 10px",
                            borderRadius: "12px",
                            fontWeight: "600",
                            fontSize: "0.8rem",
                            display: "inline-block",
                            marginBottom: "8px",
                          }}
                        >
                          ⭐ Lowest Delivery Fee
                        </span>
                      )}

                      {/* مستخدم عادي */}
                      {adminFlag !== "Y" && (
                        <div
                          style={{
                            marginTop: "10px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",
                          }}
                        >
                          <Button
                            color="warning"
                            size="sm"
                            onClick={() => handleAddFavorite(d)}
                          >
                            ★ Add to Favorite
                          </Button>

                          <Button
                            color="primary"
                            size="sm"
                            onClick={() => handleSelectDelegate(d)}
                          >
                            ✔ Select Delegate
                          </Button>
                        </div>
                      )}

                      {/* أدوات الأدمن */}
                      {adminFlag === "Y" && (
                        <>
                          <div
                            style={{
                              marginTop: "10px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <Button
                              color="warning"
                              size="sm"
                              onClick={() => startEditDelegate(d)}
                            >
                              Edit Delegate
                            </Button>

                            <Button
                              color="danger"
                              size="sm"
                              onClick={() => deleteDelegate(d._id)}
                            >
                              Delete Delegate
                            </Button>
                          </div>

                          {isEditing && (
                            <div
                              style={{
                                marginTop: "12px",
                                textAlign: "left",
                                borderTop: "1px solid #eee",
                                paddingTop: "10px",
                              }}
                            >
                              <p
                                style={{
                                  fontSize: "0.9rem",
                                  fontWeight: "600",
                                  marginBottom: "6px",
                                }}
                              >
                                Edit delegate details
                              </p>

                              <div className="mb-2">
                                <label
                                  style={{
                                    fontSize: "0.8rem",
                                    marginBottom: "2px",
                                  }}
                                >
                                  Name
                                </label>
                                <input
                                  className="form-control form-control-sm"
                                  value={editName}
                                  onChange={(e) => setEditName(e.target.value)}
                                />
                              </div>

                              <div className="mb-2">
                                <label
                                  style={{
                                    fontSize: "0.8rem",
                                    marginBottom: "2px",
                                  }}
                                >
                                  Phone
                                </label>
                                <input
                                  className="form-control form-control-sm"
                                  value={editPhone}
                                  onChange={(e) =>
                                    setEditPhone(e.target.value)
                                  }
                                />
                              </div>

                              <div className="mb-2">
                                <label
                                  style={{
                                    fontSize: "0.8rem",
                                    marginBottom: "2px",
                                  }}
                                >
                                  Delivery Fee (OMR)
                                </label>
                                <input
                                  type="number"
                                  step="0.1"
                                  className="form-control form-control-sm"
                                  value={editFee}
                                  onChange={(e) => setEditFee(e.target.value)}
                                />
                              </div>

                              <div className="mb-2">
                                <label
                                  style={{
                                    fontSize: "0.8rem",
                                    marginBottom: "2px",
                                  }}
                                >
                                  Rating
                                </label>
                                <input
                                  type="number"
                                  step="0.1"
                                  className="form-control form-control-sm"
                                  value={editRating}
                                  onChange={(e) =>
                                    setEditRating(e.target.value)
                                  }
                                />
                              </div>

                              <div className="mb-2">
                                <label
                                  style={{
                                    fontSize: "0.8rem",
                                    marginBottom: "2px",
                                  }}
                                >
                                  Avatar URL
                                </label>
                                <input
                                  className="form-control form-control-sm"
                                  value={editAvatar}
                                  onChange={(e) =>
                                    setEditAvatar(e.target.value)
                                  }
                                />
                              </div>

                              <div style={{ marginTop: "6px" }}>
                                <Button
                                  size="sm"
                                  color="primary"
                                  className="me-2"
                                  onClick={saveDelegateChanges}
                                >
                                  Save
                                </Button>
                                <Button
                                  size="sm"
                                  color="secondary"
                                  onClick={cancelEditDelegate}
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </CardBody>
                  </Card>
                </Col>
              );
            })
          )}
        </Row>
      </Container>
    </div>
  );
};

export default PlaceDetails;
