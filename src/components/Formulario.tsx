import { useState, useEffect } from "react";
import type { Medicamento } from "../types";
import "./Formulario.css";

interface Props {
  onInsertar: (medicamento: Omit<Medicamento, "id">) => void;
  onActualizar: (medicamento: Medicamento) => void;
  registroEditando: Medicamento | null;
  setRegistroEditando: (medicamento: Medicamento | null) => void;
}

const Formulario = ({ onInsertar, onActualizar, registroEditando, setRegistroEditando }: Props) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState(0);
  const [stock, setStock] = useState(0);
  const [tipo, setTipo] = useState("");

  useEffect(() => {
    if (registroEditando) {
      setNombre(registroEditando.nombre);
      setDescripcion(registroEditando.descripcion);
      setPrecio(registroEditando.precio);
      setStock(registroEditando.stock);
      setTipo(registroEditando.tipo);
    } else {
      setNombre("");
      setDescripcion("");
      setPrecio(0);
      setStock(0);
      setTipo("");
    }
  }, [registroEditando]);

  const handleSubmit = () => {
    if (!nombre || precio <= 0 || stock < 0 || !tipo) {
      alert("Por favor llena todos los campos correctamente");
      return;
    }
    if (registroEditando) {
      onActualizar({ ...registroEditando, nombre, descripcion, precio, stock, tipo });
      setRegistroEditando(null);
    } else {
      onInsertar({ nombre, descripcion, precio, stock, tipo });
    }
    setNombre("");
    setDescripcion("");
    setPrecio(0);
    setStock(0);
    setTipo("");
  };

  return (
  <div className="formulario">
    <h2>{registroEditando ? "Editar Medicamento" : "Agregar Medicamento"}</h2>
    <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
    <input placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
    <input type="number" placeholder="Precio" value={precio} onChange={(e) => setPrecio(Number(e.target.value))} />
    <input type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(Number(e.target.value))} />
    <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
      <option value="">Selecciona tipo</option>
      <option value="Analgésico">Analgésico</option>
      <option value="Antibiótico">Antibiótico</option>
      <option value="Antiinflamatorio">Antiinflamatorio</option>
      <option value="Antihipertensivo">Antihipertensivo</option>
      <option value="Vitamina">Vitamina</option>
    </select>
    <button className="btn-agregar" onClick={handleSubmit}>
      {registroEditando ? "Actualizar" : "Agregar"}
    </button>
    {registroEditando && (
      <button className="btn-cancelar" onClick={() => setRegistroEditando(null)}>Cancelar</button>
    )}
  </div>
);
};

export default Formulario;