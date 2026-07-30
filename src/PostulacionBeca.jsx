import { useState } from "react";

function PostulacionBeca() {
  const [nombre, setNombre] = useState("");
  const [promedio, setPromedio] = useState("");
  const [estrato, setEstrato] = useState("");

  const enviar = (e) => {
    e.preventDefault();
    alert(`Nombre: ${nombre}\nPromedio: ${promedio}\nEstrato: ${estrato}`);
    setNombre("");
    setPromedio("");
    setEstrato("");
  };

  const mal = promedio !== "" && parseFloat(promedio) < 3.5;

  return (
    <form onSubmit={enviar}>
      <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      <input type="number" placeholder="Promedio" value={promedio} onChange={(e) => setPromedio(e.target.value)} required />
      <select value={estrato} onChange={(e) => setEstrato(e.target.value)} required>
        <option value="">Estrato</option>
        {[1, 2, 3, 4, 5, 6].map((e) => <option key={e}>{e}</option>)}
      </select>
      {mal && <p style={{ color: "red" }}>Minimo 3.5</p>}
      <button disabled={mal}>Enviar</button>
    </form>
  );
}

export default PostulacionBeca;
