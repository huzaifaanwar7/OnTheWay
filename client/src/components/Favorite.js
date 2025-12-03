import React, { useEffect } from "react";
import { Container, Row, Col, Card, CardBody, CardText, Button } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFavorite, clearFavorites } from "../features/FavoriteSlice";

const Favorite = () => {
  const email = useSelector((state) => state.users?.user?.email);
  const favorites = useSelector((state) => state.favorites?.list || []);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // useEffect(() => {
  //   if (!email) navigate("/");
  // }, [email, navigate]);

  return (
    <div className="ontheway-page">
      <Container className="ontheway-wrapper">
        {/* Title */}
        <Row className="mt-4">
          <Col xs="12" className="text-center">
            <h2 className="ontheway-title">Favorite Delegates</h2>
            <p style={{ color: "#666", marginTop: "8px" }}>
              These are the delegates you added to your favorites list.
            </p>
          </Col>
        </Row>

        {/* Clear All Button */}
        {favorites.length > 0 && (
          <Row className="mt-3">
            <Col className="text-center">
              <Button color="danger" size="sm" onClick={() => dispatch(clearFavorites())}>
                Clear All Favorites
              </Button>
            </Col>
          </Row>
        )}

        {/* Favorites List */}
        <Row className="justify-content-center mt-4">
          <Col md="10" lg="8">
            {favorites.length === 0 ? (
              <p style={{ padding: "16px", textAlign: "center" }}>
                No favorites yet. Go to a place and add some delegates 🌟
              </p>
            ) : (
              favorites.map((fav) => (
                <Card key={fav.id} className="mb-3">
                  <CardBody className="d-flex align-items-center">
                    {/* Avatar */}
                    <img
                      src={fav.avatar}
                      alt={fav.name}
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        marginRight: "16px",
                      }}
                    />

                    {/* Delegate Info */}
                    <div style={{ flex: 1 }}>
                      <h5 style={{ marginBottom: "4px" }}>{fav.name}</h5>

                      <CardText style={{ marginBottom: "2px" }}>
                        📍 {fav.placeName}
                      </CardText>

                      <CardText style={{ marginBottom: "2px" }}>
                        📞 {fav.phone}
                      </CardText>

                      <CardText style={{ marginBottom: "2px", fontWeight: "600" }}>
                        💰 {fav.fee}
                      </CardText>
                    </div>

                    {/* Remove Button */}
                    <div>
                      <Button
                        color="secondary"
                        size="sm"
                        onClick={() => dispatch(removeFavorite(fav.id))}
                      >
                        Remove
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Favorite;