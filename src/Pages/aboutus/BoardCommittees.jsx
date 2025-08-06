import React from "react";

const BoardCommittees = () => {
  return (
    <div
      className="galaxy-pack-tech-committees"
      style={{
        backgroundColor: "#f5f5f5",
        padding: "2rem",
        color: "#333",
      }}
    >
      <h1
        style={{
          color: "#FF6B00",
          textAlign: "center",
          marginBottom: "2rem",
          fontSize: "2.5rem",
        }}
      >
        Galaxy Pack Tech Board Committees
      </h1>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2rem",
        }}
      >
        {/* Innovation Committee */}
        <div
          style={{
            backgroundColor: "white",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            borderTop: "4px solid #FF6B00",
          }}
        >
          <h2 style={{ color: "#FF6B00", marginBottom: "1rem" }}>
            Innovation & Technology Committee
          </h2>
          <p style={{ lineHeight: "1.6" }}>
            Driving cutting-edge solutions in packaging technology with a focus
            on sustainability and efficiency. Our team explores emerging
            technologies to keep Galaxy Pack Tech at the industry forefront.
          </p>
          <div
            style={{
              backgroundColor: "#E0F7E0",
              padding: "0.8rem",
              marginTop: "1rem",
              borderRadius: "4px",
            }}
          >
            <strong style={{ color: "#2E7D32" }}>Current Focus:</strong>{" "}
            Biodegradable materials research
          </div>
        </div>

        {/* Sustainability Committee */}
        <div
          style={{
            backgroundColor: "white",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            borderTop: "4px solid #4CAF50",
          }}
        >
          <h2 style={{ color: "#4CAF50", marginBottom: "1rem" }}>
            Sustainability Committee
          </h2>
          <p style={{ lineHeight: "1.6" }}>
            Committed to eco-friendly packaging solutions that reduce
            environmental impact while maintaining product integrity. We oversee
            the implementation of our Green Packaging Initiative.
          </p>
          <div
            style={{
              backgroundColor: "#FFF3E0",
              padding: "0.8rem",
              marginTop: "1rem",
              borderRadius: "4px",
            }}
          >
            <strong style={{ color: "#FF6B00" }}>2023 Achievement:</strong>{" "}
            Reduced carbon footprint by 28%
          </div>
        </div>

        {/* Operations Committee */}
        <div
          style={{
            backgroundColor: "white",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            borderTop: "4px solid #FF6B00",
          }}
        >
          <h2 style={{ color: "#FF6B00", marginBottom: "1rem" }}>
            Operations Excellence Committee
          </h2>
          <p style={{ lineHeight: "1.6" }}>
            Ensuring operational efficiency across all Galaxy Pack Tech
            facilities worldwide. We implement lean manufacturing principles and
            optimize supply chain logistics.
          </p>
          <div
            style={{
              backgroundColor: "#E0F7E0",
              padding: "0.8rem",
              marginTop: "1rem",
              borderRadius: "4px",
            }}
          >
            <strong style={{ color: "#2E7D32" }}>Key Metric:</strong> 99.2%
            on-time delivery rate
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "3rem",
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "8px",
          maxWidth: "1200px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <h2
          style={{
            color: "#FF6B00",
            textAlign: "center",
            marginBottom: "1.5rem",
          }}
        >
          Our Committee Structure
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                backgroundColor: "#FF6B00",
                color: "white",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                fontSize: "1.5rem",
                fontWeight: "bold",
              }}
            >
              7
            </div>
            <p style={{ marginTop: "0.5rem", fontWeight: "500" }}>
              Standing Committees
            </p>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                backgroundColor: "#4CAF50",
                color: "white",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                fontSize: "1.5rem",
                fontWeight: "bold",
              }}
            >
              24
            </div>
            <p style={{ marginTop: "0.5rem", fontWeight: "500" }}>
              Committee Members
            </p>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                backgroundColor: "#FF6B00",
                color: "white",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                fontSize: "1.5rem",
                fontWeight: "bold",
              }}
            >
              4
            </div>
            <p style={{ marginTop: "0.5rem", fontWeight: "500" }}>
              Quarterly Meetings
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardCommittees;
