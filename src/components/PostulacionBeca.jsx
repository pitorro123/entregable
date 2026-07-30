import { useState } from "react";
import "./PostulacionBeca.css";

function PostulacionBeca() {
  const [nombre, setNombre] = useState("");
  const [promedio, setPromedio] = useState("");
  const [estrato, setEstrato] = useState("");

  const [enviado, setEnviado] = useState(false);

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  const reiniciar = () => {
    setNombre("");
    setPromedio("");
    setEstrato("");
    setEnviado(false);
  };

  const mal = promedio !== "" && parseFloat(promedio) < 3.5;

  if (enviado) {
    return (
      <div className="beca-card">
        <div className="exito">
          <h2>Postulación enviada</h2>
          <p>Hemos recibido tu solicitud correctamente.</p>
          <div className="exito-resumen">
            <div><span>Nombre</span> {nombre}</div>
            <div><span>Promedio</span> {promedio}</div>
            <div><span>Estrato</span> {estrato}</div>
          </div>
          <button className="btn-reiniciar" onClick={reiniciar}>
            Postular otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="beca-card">
      <div className="beca-header">
        <h2>Postulación a Beca</h2>
        <p>Completa los datos para aplicar</p>
      </div>

      <form onSubmit={enviar} className="beca-form">
        <div className="campo">
          <label htmlFor="nombre">Nombre del estudiante</label>
          <input
            id="nombre"
            placeholder="Ej. María Pérez"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            onInvalid={(e) => {
              if (e.target.validity.valueMissing) e.target.setCustomValidity("Este campo es obligatorio");
            }}
            onInput={(e) => e.target.setCustomValidity("")}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="promedio">Promedio acumulado</label>
          <input
            id="promedio"
            type="number"
            placeholder="0.0 - 6.0"
            min="1"
            max="6"
            step="0.1"
            value={promedio}
            onChange={(e) => setPromedio(e.target.value)}
            onInvalid={(e) => {
              if (e.target.validity.valueMissing) e.target.setCustomValidity("Este campo es obligatorio");
              if (e.target.validity.rangeOverflow) e.target.setCustomValidity("El máximo permitido es 6");
              if (e.target.validity.rangeUnderflow) e.target.setCustomValidity("El mínimo permitido es 1");
            }}
            onInput={(e) => e.target.setCustomValidity("")}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="estrato">Estrato socioeconómico</label>
          <select
            id="estrato"
            value={estrato}
            onChange={(e) => setEstrato(e.target.value)}
            onInvalid={(e) => {
              if (e.target.validity.valueMissing) e.target.setCustomValidity("Selecciona un estrato");
            }}
            onInput={(e) => e.target.setCustomValidity("")}
            required
          >
            <option value="">-- Selecciona --</option>
            {[1, 2, 3, 4, 5, 6].map((e) => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </div>

        {mal && (
          <div className="alerta">
            El promedio mínimo para postulación es 3.5
          </div>
        )}

        <button type="submit" className="btn-enviar" disabled={mal}>
          {mal ? "Promedio insuficiente" : "Enviar postulación"}
        </button>
      </form>
    </div>
  );
}

export default PostulacionBeca;
