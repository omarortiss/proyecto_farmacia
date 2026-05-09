import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase";
import type { Medicamento } from "../types";

const useMedicamentos = () => {
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>([]);

  const traer = async () => {
    const { data, error } = await supabase.from("medicamentos").select("*");
    if (error) {
      console.error("Error al traer medicamentos", error);
      return;
    }
    setMedicamentos(data);
  };

  const insertar = async (medicamento: Omit<Medicamento, "id">) => {
    const { error } = await supabase.from("medicamentos").insert(medicamento);
    if (error) {
      console.error("Error al insertar", error);
      return;
    }
    traer();
  };

  const eliminar = async (id: number) => {
    const confirmar = confirm("¿Estás seguro de eliminar este medicamento?");
    if (!confirmar) return;
    const { error } = await supabase.from("medicamentos").delete().eq("id", id);
    if (error) {
      console.error("Error al eliminar", error);
      return;
    }
    traer();
  };

  useEffect(() => {
    traer();
  }, []);


  const actualizar = async (medicamento: Medicamento) => {
  const { error } = await supabase
    .from("medicamentos")
    .update({
      nombre: medicamento.nombre,
      descripcion: medicamento.descripcion,
      precio: medicamento.precio,
      stock: medicamento.stock,
      tipo: medicamento.tipo,
    })
    .eq("id", medicamento.id);
  if (error) {
    console.error("Error al actualizar", error);
    return;
  }
  traer();
};

  return {
    medicamentos,
    insertar,
    eliminar,
    actualizar,
  };
};

export default useMedicamentos;