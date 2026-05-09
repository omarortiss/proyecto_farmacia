import { useState } from "react";
import type { Medicamento } from "../types";
import "./TableList.css";

interface Props {
  medicamentos: Medicamento[];
  onEliminar: (id: number) => void;
  onEditar: (medicamento: Medicamento) => void;
}

const TableList = ({ medicamentos, onEliminar, onEditar }: Props) => {
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [orden, setOrden] = useState("ninguno");

  const medicamentosFiltrados = medicamentos.filter((m) => {
    if (filtroTipo === "todos") return true;
    return m.tipo === filtroTipo;
  });
  const valorTotal = medicamentos.reduce((total, m) => total + m.precio * m.stock, 0);
  const medicamentosOrdenados = [...medicamentosFiltrados].sort((a, b) => {
  if (orden === "nombre") return a.nombre.localeCompare(b.nombre);
  if (orden === "precio-asc") return a.precio - b.precio;
  if (orden === "precio-desc") return b.precio - a.precio;
  return 0;
});

 return (
  <div className="tablelist">
    <div className="filtros">
      <button onClick={() => setFiltroTipo("todos")}>Todos</button>
      <button onClick={() => setFiltroTipo("Analgésico")}>Analgésico</button>
      <button onClick={() => setFiltroTipo("Antibiótico")}>Antibiótico</button>
      <button onClick={() => setFiltroTipo("Antiinflamatorio")}>Antiinflamatorio</button>
      <button onClick={() => setFiltroTipo("Antihipertensivo")}>Antihipertensivo</button>
      <button onClick={() => setFiltroTipo("Vitamina")}>Vitamina</button>
    </div>

    <div className="ordenar">
      <select value={orden} onChange={(e) => setOrden(e.target.value)}>
        <option value="ninguno">-----</option>
        <option value="nombre">Nombre A-Z</option>
        <option value="precio-asc">Precio menor a mayor</option>
        <option value="precio-desc">Precio mayor a menor</option>
      </select>
    </div>

    <p className="valor-total">Valor total del inventario: ${valorTotal.toFixed(2)}</p>

    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Tipo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {medicamentosOrdenados.map((m) => (
          <tr key={m.id} className={m.stock < 5 ? "stock-bajo" : ""}>
            <td>{m.nombre}</td>
            <td>{m.descripcion}</td>
            <td>${m.precio}</td>
            <td>{m.stock < 5}{m.stock}</td>
            <td>{m.tipo}</td>
            <td>
              <button className="btn-editar" onClick={() => onEditar(m)}>Editar</button>
              <button className="btn-eliminar" onClick={() => onEliminar(m.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
};

export default TableList;