import React from "react";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f4",
        color: "#1c1917",
        scrollBehavior: "smooth",
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          backgroundColor: "#111827",
          color: "white",
          padding: "18px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
        }}
      >
        <h2 style={{ margin: 0 }}>Gudino's Pizza</h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <a href="#about" style={navLink}>
            About
          </a>

          <a href="#menu" style={navLink}>
            Menu
          </a>

          <a href="#gallery" style={navLink}>
            Gallery
          </a>

          <a href="#events" style={navLink}>
            Events
          </a>

          <a href="#contact" style={navLink}>
            Contact
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: "120px 20px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "64px",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          Gudino's Wood Fired Pizza
        </h1>

        <p
          style={{
            maxWidth: "760px",
            margin: "0 auto",
            fontSize: "22px",
            lineHeight: "1.7",
            color: "#e7e5e4",
          }}
        >
          Authentic handcrafted wood fired pizza serving San Jose through
          catering, local events, church gatherings, and community pop-ups.
        </p>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://www.instagram.com/gudinos_wood_fire_pizza/"
            target="_blank"
            rel="noreferrer"
            style={heroButton}
          >
            View Instagram
          </a>

          <a href="#contact" style={secondaryButton}>
            Catering Info
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "90px 20px",
        }}
      >
        <h2 style={sectionTitle}>About Gudino's</h2>

        <p style={bodyText}>
          Gudino's Wood Fired Pizza is a San Jose based mobile pizza business
          focused on handcrafted pizzas cooked in a traditional wood fired oven.
          The business continues to grow through strong community engagement,
          local events, and authentic customer interaction throughout the Bay Area.
        </p>
      </section>

      {/* MENU */}
      <section
        id="menu"
        style={{
          backgroundColor: "white",
          padding: "90px 20px",
        }}
      >
        <h2 style={centerTitle}>Featured Menu</h2>

        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            backgroundColor: "#1c1917",
            color: "white",
            borderRadius: "24px",
            padding: "50px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
        >
          <h3
            style={{
              textAlign: "center",
              fontSize: "52px",
              color: "#ef4444",
              marginBottom: "20px",
            }}
          >
            GUDINO'S
          </h3>

          <h4
            style={{
              textAlign: "center",
              fontSize: "38px",
              marginBottom: "20px",
            }}
          >
            Cheese Pizza — $15
          </h4>

          <p
            style={{
              textAlign: "center",
              color: "#fb923c",
              fontSize: "24px",
              marginBottom: "35px",
            }}
          >
            Additional Toppings + $2
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "18px",
              fontSize: "22px",
              textAlign: "center",
            }}
          >
            <div>• Pepperoni</div>
            <div>• Jalapeño</div>
            <div>• Ham</div>
            <div>• Mushroom</div>
            <div>• Bacon</div>
            <div>• Pineapple</div>
            <div>• Sausage</div>
            <div>• Salami</div>
          </div>

          <p
            style={{
              textAlign: "center",
              marginTop: "35px",
              color: "#fca5a5",
              fontSize: "16px",
            }}
          >
            Additional charge may apply for credit card payments.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        style={{
          padding: "90px 20px",
          backgroundColor: "#f5f5f4",
        }}
      >
        <h2 style={centerTitle}>Pizza Gallery</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {[
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1974&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=1974&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
          ].map((image) => (
            <img
              key={image}
              src={image}
              alt="Pizza"
              style={{
                width: "100%",
                height: "280px",
                objectFit: "cover",
                borderRadius: "22px",
                transition: "0.3s",
              }}
            />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        style={{
          backgroundColor: "white",
          padding: "90px 20px",
        }}
      >
        <h2 style={centerTitle}>Customer Favorites</h2>

        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
          }}
        >
          {[
            "Amazing pizza and great service at local events.",
            "The wood fired flavor is honestly one of the best in San Jose.",
            "Super friendly owner and perfect catering experience.",
          ].map((review) => (
            <div
              key={review}
              style={{
                backgroundColor: "#f5f5f4",
                padding: "35px",
                borderRadius: "22px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
              }}
            >
              <p style={reviewText}>“{review}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section
        id="events"
        style={{
          padding: "90px 20px",
          backgroundColor: "#111827",
          color: "white",
        }}
      >
        <h2 style={centerTitleWhite}>Upcoming Events</h2>

        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "grid",
            gap: "20px",
          }}
        >
          <div style={eventCard}>
            <h3>Community Pop-Up Event</h3>
            <p>Coming Soon</p>
          </div>

          <div style={eventCard}>
            <h3>Church Gathering Catering</h3>
            <p>Coming Soon</p>
          </div>

          <div style={eventCard}>
            <h3>Private Event Bookings</h3>
            <p>Available Upon Request</p>
          </div>
        </div>
      </section>

      {/* INSTAGRAM FEED PLACEHOLDER */}
      <section
        style={{
          padding: "90px 20px",
          backgroundColor: "white",
          textAlign: "center",
        }}
      >
        <h2 style={centerTitle}>Instagram Feed</h2>

        <div
          style={{
            maxWidth: "900px",
            margin: "40px auto 0",
            backgroundColor: "#f5f5f4",
            borderRadius: "22px",
            padding: "60px 20px",
          }}
        >
          <p style={bodyText}>
            Instagram feed integration coming soon.
          </p>

          <a
            href="https://www.instagram.com/gudinos_wood_fire_pizza/"
            target="_blank"
            rel="noreferrer"
            style={heroButton}
          >
            Visit Instagram
          </a>
        </div>
      </section>

      {/* MAP PLACEHOLDER */}
      <section
        style={{
          padding: "90px 20px",
          backgroundColor: "#f5f5f4",
          textAlign: "center",
        }}
      >
        <h2 style={centerTitle}>Location</h2>

        <div
          style={{
            maxWidth: "900px",
            margin: "40px auto 0",
            backgroundColor: "#d6d3d1",
            borderRadius: "22px",
            padding: "80px 20px",
          }}
        >
          <p style={bodyText}>
            Google Maps integration coming soon.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: "90px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={centerTitleWhite}>Contact & Catering</h2>

        <p style={contactText}>San Jose, California</p>

        <p style={contactText}>
          Instagram: @gudinos_wood_fire_pizza
        </p>

        <p style={comingSoonText}>
          Phone Number Coming Soon
        </p>

        <p style={comingSoonText}>
          Business Email Coming Soon
        </p>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://www.instagram.com/gudinos_wood_fire_pizza/"
            target="_blank"
            rel="noreferrer"
            style={heroButton}
          >
            Message on Instagram
          </a>

          <button style={secondaryButton}>
            Catering Form Coming Soon
          </button>
        </div>
      </section>
    </div>
  );
}

/* STYLES */

const navLink = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

const heroButton = {
  backgroundColor: "#f97316",
  color: "white",
  padding: "15px 28px",
  borderRadius: "14px",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "18px",
  border: "none",
};

const secondaryButton = {
  backgroundColor: "transparent",
  color: "white",
  border: "2px solid white",
  padding: "15px 28px",
  borderRadius: "14px",
  fontWeight: "bold",
  fontSize: "18px",
};

const sectionTitle = {
  fontSize: "42px",
  marginBottom: "30px",
};

const centerTitle = {
  textAlign: "center",
  fontSize: "42px",
  marginBottom: "50px",
};

const centerTitleWhite = {
  textAlign: "center",
  fontSize: "42px",
  marginBottom: "50px",
  color: "white",
};

const bodyText = {
  fontSize: "20px",
  lineHeight: "1.9",
  color: "#44403c",
};

const reviewText = {
  fontSize: "18px",
  lineHeight: "1.7",
  color: "#44403c",
};

const contactText = {
  fontSize: "20px",
  marginBottom: "15px",
};

const comingSoonText = {
  fontSize: "20px",
  marginBottom: "15px",
  color: "#d6d3d1",
};

const eventCard = {
  backgroundColor: "#1f2937",
  padding: "35px",
  borderRadius: "20px",
};