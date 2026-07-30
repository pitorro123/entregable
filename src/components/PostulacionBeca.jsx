import { useState, useRef } from "react";
import "./PostulacionBeca.css";

function PostulacionBeca() {
  const [nombre, setNombre] = useState("");
  const [promedio, setPromedio] = useState("");
  const [estrato, setEstrato] = useState("");
  const [enviado, setEnviado] = useState(false);

  const inputProm = useRef(null);
  const inputNom = useRef(null);
  const selectEstrato = useRef(null);

  const validar = (el, msg) => {
    if (el) { el.setCustomValidity(msg); el.reportValidity(); }
    return false;
  };

  const enviar = (e) => {
    e.preventDefault();
    if (nombre === "") return validar(inputNom.current, "Completa este campo");
    if (promedio === "") return validar(inputProm.current, "Completa este campo");
    const num = parseFloat(promedio);
    if (num < 1 || num > 6) return validar(inputProm.current, "Debe estar entre 1 y 6");
    if (estrato === "") return validar(selectEstrato.current, "Selecciona una opción");
    inputProm.current?.setCustomValidity("");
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

      <form onSubmit={enviar} className="beca-form" noValidate>
        <div className="campo">
          <label htmlFor="nombre">Nombre del estudiante</label>
          <input
            id="nombre"
            placeholder="Ej. María Pérez"
            value={nombre}
            ref={inputNom}
            onChange={(e) => { setNombre(e.target.value); e.target.setCustomValidity(""); }}
            aria-required="true"
          />
        </div>

        <div className="campo">
          <label htmlFor="promedio">Promedio acumulado</label>
          <input
            ref={inputProm}
            id="promedio"
            type="number"
            placeholder="0.0 - 6.0"
            value={promedio}
            onChange={(e) => { setPromedio(e.target.value); e.target.setCustomValidity(""); }}
            aria-required="true"
          />
        </div>

        <div className="campo">
          <label htmlFor="estrato">Estrato socioeconómico</label>
          <select
            id="estrato"
            value={estrato}
            ref={selectEstrato}
            onChange={(e) => { setEstrato(e.target.value); e.target.setCustomValidity(""); }}
            aria-required="true"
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
