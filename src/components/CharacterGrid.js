export default function CharacterGrid() {
  const characters = [
    {
      image: "/images/Prabhas.jpg",
      name: "Prabhas",
      role: "Hero",
    },
    {
      image: "/images/TriptiDimri.jpg",
      name: "Tripti Dimri",
      role: "Heroine",
    },
    {
      name: "Sandeep Reddy Vanga",
      image: "/images/SRV.jpg",
      role: "Director",
    },
    {
      name: "Harshavardhan Rameshwar",
      image: "/images/HarshavardhanRameshwar.jpg",
      role: "Music Director",
    },
    {
      name: "Kanchana",
      image: "/images/Kanchana.jpg",
      role: "Important Role",
    },
    {
      name: "Prakash Raj",
      image: "/images/PrakashRaj.jpg",
      role: "Important Role",
    },
    {
      name: "Vivek Oberoi",
      image: "/images/VivekOberoi.jpg",
      role: "Important Role",
    },
  ];

  return (
    <section
    id="cast"
      style={{
        background: "black",
        padding: "100px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: "red",
          fontSize: "42px",
          marginBottom: "60px",
          letterSpacing: "3px",
        }}
      >
        CAST
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "40px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {characters.map((char) => (
          <div
            key={char.name}
            className="character-card"
            style={{
              background: "#111",
              borderRadius: "12px",
              overflow: "hidden",
              position: "relative",
              cursor: "pointer",
              transition: "0.4s",
              boxShadow: "0 0 15px rgba(255,0,0,0.1)",
            }}
          >
            {/* Image wrapper */}
            <div
              style={{
                overflow: "hidden",
                height: "320px",
              }}
            >
              <img
                src={char.image}
                alt={char.name}
                className="character-img"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                }}
              />
            </div>

            {/* Gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85), transparent 60%)",
              }}
            />

            {/* Text content */}
            <div
              className="character-text"
              style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                color: "white",
                textAlign: "left",
                transform: "translateY(20px)",
                opacity: 0.85,
                transition: "0.4s",
              }}
            >
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "bold",
                  letterSpacing: "1px",
                }}
              >
                {char.name}
              </div>

              {char.role && (
                <div
                  style={{
                    fontSize: "13px",
                    color: "#ccc",
                    marginTop: "4px",
                    letterSpacing: "1px",
                  }}
                >
                  {char.role.toUpperCase()}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Hover animations */}
      <style jsx>{`
        .character-card:hover {
          box-shadow: 0 0 30px rgba(255, 0, 0, 0.5);
          transform: translateY(-6px);
        }

        .character-card:hover .character-img {
          transform: scale(1.08);
        }

        .character-card:hover .character-text {
          transform: translateY(0);
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
