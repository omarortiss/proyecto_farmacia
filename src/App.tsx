import { useState } from "react";
import { useMedicamentos } from "./hooks";
import { Formulario, TableList } from "./components";
import type { Medicamento } from "./types";

function App() {
  const { medicamentos, insertar, eliminar, actualizar } = useMedicamentos();
  const [registroEditando, setRegistroEditando] = useState<Medicamento | null>(null);

  return (
    <>
      <h1>mega farmacia</h1>
      <Formulario
        onInsertar={insertar}
        onActualizar={actualizar}
        registroEditando={registroEditando}
        setRegistroEditando={setRegistroEditando}
      />
      <TableList
        medicamentos={medicamentos}
        onEliminar={eliminar}
        onEditar={(m) => setRegistroEditando(m)}
      />
    </>
  );
}

export default App;