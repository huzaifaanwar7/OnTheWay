// src/components/Admin.js
import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
} from "reactstrap";
import { useSelector } from "react-redux";

const Admin = () => {
  const user = useSelector((state) => state.users?.user);
  const email = user?.email;
  const adminFlag = user?.adminFlag; // "Y" for admin

  const [places, setPlaces] = useState([]);
  const [delegates, setDelegates] = useState([]);

  // Place form
  const [placeName, setPlaceName] = useState("");
  const [placeCity, setPlaceCity] = useState("");
  const [editingPlaceId, setEditingPlaceId] = useState(null);

  // Delegate form
  const [delegateName, setDelegateName] = useState("");
  const [delegatePhone, setDelegatePhone] = useState("");
  const [delegateFee, setDelegateFee] = useState("");
  const [delegateRating, setDelegateRating] = useState("4.5");
  const [delegateAvatarUrl, setDelegateAvatarUrl] = useState("");
  const [selectedPlaceName, setSelectedPlaceName] = useState("");
  const [editingDelegateId, setEditingDelegateId] = useState(null);

  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  // ================== LOAD DATA ==================
  useEffect(() => {
    // Load places
    fetch("http://localhost:5000/places")
      .then((res) => res.json())
      .then((data) => {
        console.log("PLACES FROM API:", data);
        setPlaces(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error("Error fetching places:", err));
  }, []);

  useEffect(() => {
    // Load delegates
    fetch("http://localhost:5000/delegates")
      .then((res) => res.json())
      .then((data) => {
        console.log("DELEGATES FROM API:", data);
        setDelegates(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error("Error fetching delegates:", err));
  }, []);

  // ================== PLACES ==================
  const handleAddPlace = async (e) => {
    e.preventDefault();
    if (!placeName.trim()) {
      showMessage("Place name is required.");
      return;
    }

    // EDIT
    if (editingPlaceId) {
      try {
        const res = await fetch(
          `http://localhost:5000/admin/place/${editingPlaceId}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email, // required for checkAdmin
              name: placeName,
              city: placeCity,
            }),
          }
        );

        const data = await res.json();
        console.log("UPDATE PLACE RESPONSE:", res.status, data);

        if (!res.ok) {
          showMessage(data.message || "Failed to update place.");
        } else {
          showMessage("Place updated successfully.");
          setPlaces((prev) =>
            prev.map((p) =>
              p._id === editingPlaceId
                ? data.place || { ...p, name: placeName, city: placeCity }
                : p
            )
          );
          setPlaceName("");
          setPlaceCity("");
          setEditingPlaceId(null);
        }
      } catch (err) {
        console.error("Error updating place:", err);
        showMessage("Server error while updating place.");
      }
      return;
    }

    // ADD
    try {
      const res = await fetch("http://localhost:5000/admin/place", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email, // required for checkAdmin
          name: placeName,
          city: placeCity,
        }),
      });

      const data = await res.json();
      console.log("ADD PLACE RESPONSE:", res.status, data);

      if (!res.ok) {
        showMessage(data.message || "Failed to add place.");
      } else {
        showMessage("Place added successfully.");
        setPlaceName("");
        setPlaceCity("");
        if (data.place) setPlaces((prev) => [...prev, data.place]);
      }
    } catch (err) {
      console.error("Error adding place:", err);
      showMessage("Server error while adding place.");
    }
  };

  const handleEditPlaceClick = (place) => {
    setEditingPlaceId(place._id);
    setPlaceName(place.name || "");
    setPlaceCity(place.city || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeletePlace = async (placeId) => {
    if (!window.confirm("Are you sure you want to delete this place?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/admin/place/${placeId}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }), // for checkAdmin
        }
      );

      const data = await res.json();
      console.log("DELETE PLACE RESPONSE:", res.status, data);

      if (!res.ok) {
        showMessage(data.message || "Failed to delete place.");
      } else {
        showMessage("Place deleted successfully.");
        setPlaces((prev) => prev.filter((p) => p._id !== placeId));

        // remove delegates whose place name == deleted place.name
        if (data.place?.name) {
          setDelegates((prev) =>
            prev.filter((d) => d.place !== data.place.name)
          );
        }
      }
    } catch (err) {
      console.error("Error deleting place:", err);
      showMessage("Server error while deleting place.");
    }
  };

  // ================== DELEGATES ==================
  const handleAddDelegate = async (e) => {
    e.preventDefault();

    if (
      !delegateName.trim() ||
      !delegatePhone.trim() ||
      !delegateFee ||
      !selectedPlaceName
    ) {
      showMessage("Please fill all required delegate fields.");
      return;
    }

    const payload = {
      email, // required for checkAdmin
      name: delegateName,
      phone: delegatePhone,
      fee: Number(delegateFee),
      rating: Number(delegateRating),
      avatar: delegateAvatarUrl,   // << matches model & server.js
      place: selectedPlaceName,    // << must equal Place.name
    };

    // EDIT
    if (editingDelegateId) {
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
        console.log("UPDATE DELEGATE RESPONSE:", res.status, data);

        if (!res.ok) {
          showMessage(data.message || "Failed to update delegate.");
        } else {
          showMessage("Delegate updated successfully.");
          setDelegates((prev) =>
            prev.map((d) =>
              d._id === editingDelegateId
                ? data.delegate || { ...d, ...payload }
                : d
            )
          );
          resetDelegateForm();
        }
      } catch (err) {
        console.error("Error updating delegate:", err);
        showMessage("Server error while updating delegate.");
      }
      return;
    }

    // ADD
    try {
      const res = await fetch("http://localhost:5000/admin/delegate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("ADD DELEGATE RESPONSE:", res.status, data);

      if (!res.ok) {
        showMessage(data.message || "Failed to add delegate.");
      } else {
        showMessage("Delegate added successfully.");
        if (data.delegate) setDelegates((prev) => [...prev, data.delegate]);
        resetDelegateForm();
      }
    } catch (err) {
      console.error("Error adding delegate:", err);
      showMessage("Server error while adding delegate.");
    }
  };

  const resetDelegateForm = () => {
    setDelegateName("");
    setDelegatePhone("");
    setDelegateFee("");
    setDelegateRating("4.5");
    setDelegateAvatarUrl("");
    setSelectedPlaceName("");
    setEditingDelegateId(null);
  };

  const handleEditDelegateClick = (delegate) => {
    setEditingDelegateId(delegate._id);
    setDelegateName(delegate.name || "");
    setDelegatePhone(delegate.phone || "");
    setDelegateFee(
      delegate.fee !== undefined && delegate.fee !== null
        ? String(delegate.fee)
        : ""
    );
    setDelegateRating(
      delegate.rating !== undefined && delegate.rating !== null
        ? String(delegate.rating)
        : "4.5"
    );
    setDelegateAvatarUrl(delegate.avatar || "");
    setSelectedPlaceName(delegate.place || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteDelegate = async (delegateId) => {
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
      console.log("DELETE DELEGATE RESPONSE:", res.status, data);

      if (!res.ok) {
        showMessage(data.message || "Failed to delete delegate.");
      } else {
        showMessage("Delegate deleted successfully.");
        setDelegates((prev) => prev.filter((d) => d._id !== delegateId));
      }
    } catch (err) {
      console.error("Error deleting delegate:", err);
      showMessage("Server error while deleting delegate.");
    }
  };

  // ================== AUTH GUARD ==================
  if (!adminFlag || adminFlag !== "Y") {
    return (
      <div className="ontheway-page">
        <Container className="ontheway-wrapper mt-4">
          <Row>
            <Col className="text-center">
              <h2 className="ontheway-title">Admin Panel</h2>
              <p style={{ marginTop: "8px" }}>
                You are not authorized to view this page.
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  // ================== RENDER ==================
  return (
    <div className="ontheway-page">
      <Container className="ontheway-wrapper mt-4">
        <Row>
          <Col className="text-center">
            <h2 className="ontheway-title">Admin Panel</h2>
            <p style={{ color: "#666", marginTop: "8px" }}>
              Add, edit and delete places and delegates for the OnTheWay app.
            </p>
          </Col>
        </Row>

        {message && (
          <Row className="mt-3">
            <Col>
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

        {/* Forms */}
        <Row className="mt-4">
          {/* Place form */}
          <Col md="6" className="mb-3">
            <Card>
              <CardBody>
                <h4>{editingPlaceId ? "Edit Place" : "Add Place"}</h4>
                <Form onSubmit={handleAddPlace}>
                  <FormGroup>
                    <Label>Place Name *</Label>
                    <Input
                      type="text"
                      value={placeName}
                      onChange={(e) => setPlaceName(e.target.value)}
                      placeholder="e.g. Muscat"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>City / Description</Label>
                    <Input
                      type="text"
                      value={placeCity}
                      onChange={(e) => setPlaceCity(e.target.value)}
                      placeholder="Optional"
                    />
                  </FormGroup>
                  <Button color="primary" type="submit" className="me-2">
                    {editingPlaceId ? "Update Place" : "Add Place"}
                  </Button>
                  {editingPlaceId && (
                    <Button
                      type="button"
                      color="secondary"
                      onClick={() => {
                        setEditingPlaceId(null);
                        setPlaceName("");
                        setPlaceCity("");
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </Form>
              </CardBody>
            </Card>
          </Col>

          {/* Delegate form */}
          <Col md="6" className="mb-3">
            <Card>
              <CardBody>
                <h4>{editingDelegateId ? "Edit Delegate" : "Add Delegate"}</h4>
                <Form onSubmit={handleAddDelegate}>
                  <FormGroup>
                    <Label>Delegate Name *</Label>
                    <Input
                      type="text"
                      value={delegateName}
                      onChange={(e) => setDelegateName(e.target.value)}
                      placeholder="e.g. Ahmed Al Busaidi"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>Phone *</Label>
                    <Input
                      type="text"
                      value={delegatePhone}
                      onChange={(e) => setDelegatePhone(e.target.value)}
                      placeholder="e.g. +968 9xxxxxxx"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>Delivery Fee (OMR) *</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={delegateFee}
                      onChange={(e) => setDelegateFee(e.target.value)}
                      placeholder="e.g. 1.5"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>Rating</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={delegateRating}
                      onChange={(e) => setDelegateRating(e.target.value)}
                      placeholder="e.g. 4.7"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>Avatar URL</Label>
                    <Input
                      type="text"
                      value={delegateAvatarUrl}
                      onChange={(e) => setDelegateAvatarUrl(e.target.value)}
                      placeholder="https://..."
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>Place *</Label>
                    <Input
                      type="select"
                      value={selectedPlaceName}
                      onChange={(e) => setSelectedPlaceName(e.target.value)}
                    >
                      <option value="">Select place...</option>
                      {places.map((p) => (
                        <option key={p._id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </Input>
                  </FormGroup>
                  <Button color="success" type="submit" className="me-2">
                    {editingDelegateId ? "Update Delegate" : "Add Delegate"}
                  </Button>
                  {editingDelegateId && (
                    <Button
                      type="button"
                      color="secondary"
                      onClick={resetDelegateForm}
                    >
                      Cancel
                    </Button>
                  )}
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>

        {/* Lists */}
        <Row className="mt-4">
          {/* Places list */}
          <Col md="6" className="mb-3">
            <h5>Places</h5>
            {places.length === 0 && <p>No places added yet.</p>}
            {places.map((place) => (
              <Card key={place._id} className="mb-2">
                <CardBody className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{place.name}</strong>
                    {place.city && (
                      <div style={{ fontSize: "0.9rem", color: "#666" }}>
                        {place.city}
                      </div>
                    )}
                  </div>
                  <div>
                    <Button
                      size="sm"
                      color="warning"
                      className="me-2"
                      onClick={() => handleEditPlaceClick(place)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      color="danger"
                      onClick={() => handleDeletePlace(place._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </Col>

          {/* Delegates list */}
          <Col md="6" className="mb-3">
            <h5>Delegates</h5>
            {delegates.length === 0 && <p>No delegates added yet.</p>}
            {delegates.map((delegate) => (
              <Card key={delegate._id} className="mb-2">
                <CardBody className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{delegate.name}</strong>
                    <div style={{ fontSize: "0.9rem", color: "#666" }}>
                      {delegate.phone} • Fee: {delegate.fee} OMR • Rating:{" "}
                      {delegate.rating}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#888" }}>
                      Place: {delegate.place || "—"}
                    </div>
                  </div>
                  <div>
                    <Button
                      size="sm"
                      color="warning"
                      className="me-2"
                      onClick={() => handleEditDelegateClick(delegate)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      color="danger"
                      onClick={() => handleDeleteDelegate(delegate._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Admin;
