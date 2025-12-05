import { useEffect, useState } from "react";

function App() {
  const [estado, setEstado] = useState("Conectando...");

  useEffect(() => {
    fetch("http://localhost:8080/health")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          setEstado("✅ Backend conectado correctamente");
        } else {
          setEstado("❌ El backend respondió, pero no está OK");
        }
      })
      .catch((error) => {
        setEstado("❌ Error de conexión al backend");
        console.error("Error:", error);
      });
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontSize: "24px" }}>
      <h1>{estado}</h1>
    </div>
  );
}

export default App;



