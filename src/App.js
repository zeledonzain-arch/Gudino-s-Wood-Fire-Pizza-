import React from "react";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f4",
        color: "#1c1917",
      }}
    >
      {/* HERO SECTION */}
      <section
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: "110px 20px",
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
          catering, community events, church gatherings, and local pop-ups.
        </p>

        <a
          href="https://www.instagram.com/gudinos_wood_fire_pizza/"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            marginTop: "35px",
            backgroundColor: "#f97316",
            color: "white",
            padding: "16px 30px",
            borderRadius: "14px",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          View Instagram
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "90px 20px",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "30px",
          }}
        >
          About Gudino's
        </h2>

        <p
          style={{
            fontSize: "20px",
            lineHeight: "1.9",
            color: "#44403c",
          }}
        >
          Gudino's Wood Fired Pizza is a San Jose based mobile pizza business
          focused on handcrafted pizzas cooked in a traditional wood fired oven.
          The business has grown through strong community engagement, local
          events, and social media communication with loyal customers
          throughout the Bay Area.
        </p>
      </section>

      {/* MENU SECTION */}
      <section
        style={{
          backgroundColor: "white",
          padding: "90px 20px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "50px",
          }}
        >
          Featured Menu
        </h2>

        <div
          style={{
            maxWidth: "850px",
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

      {/* COMMUNITY SECTION */}
      <section
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "90px 20px",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "30px",
          }}
        >
          Community Focused
        </h2>

        <p
          style={{
            fontSize: "20px",
            lineHeight: "1.9",
            color: "#44403c",
          }}
        >
          Gudino's Wood Fired Pizza continues to grow through community support,
          local events, and authentic customer interaction. Their social media
          presence highlights customer experiences, catering events, and fresh
          handcrafted pizzas that connect with younger audiences, families, and
          local food enthusiasts throughout San Jose.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "30px",
          }}
        >
          Contact & Catering
        </h2>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "15px",
          }}
        >
          San Jose, California
        </p>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "15px",
          }}
        >
          Instagram: @gudinos_wood_fire_pizza
        </p>

        {/* OPTIONAL PHONE NUMBER */}
        <p
          style={{
            fontSize: "20px",
            marginBottom: "15px",
            color: "#d6d3d1",
          }}
        >
          Phone Number Coming Soon
        </p>

        {/* OPTIONAL EMAIL */}
        <p
          style={{
            fontSize: "20px",
            marginBottom: "30px",
            color: "#d6d3d1",
          }}
        >
          Business Email Coming Soon
        </p>

        <a
          href="https://www.instagram.com/gudinos_wood_fire_pizza/"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            backgroundColor: "#f97316",
            color: "white",
            padding: "15px 28px",
            borderRadius: "14px",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          Message on Instagram
        </a>
      </section>
    </div>
  );
}