import { VehicleForm } from "@/components/admin/VehicleForm";

export default function NovoVeiculoPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">
        Novo Veículo
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Cadastre um novo veículo.
      </p>

      <VehicleForm />
    </>
  );
}