import { SaleFormData } from "@/types/sale-form";

interface SaleFormProps {
  sale: SaleFormData;
  setSale: React.Dispatch<React.SetStateAction<SaleFormData>>;
}

export function SaleForm({
  sale,
  setSale,
}: SaleFormProps) {
  return (
    <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-8">
      <h2 className="text-2xl font-bold text-red-600">
        Dados da Venda
      </h2>

      <p className="mt-2 text-gray-600">
        Preencha as informações da venda do veículo.
      </p>

      {/* DADOS DA VENDA */}

      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold">
          Informações da Venda
        </h3>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="mb-2 block font-medium">
              Valor da venda
            </label>

            <input
              type="number"
              inputMode="numeric"
              placeholder="Ex.: 85000"
              value={sale.sale_price}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  sale_price: e.target.value,
                }))
              }
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Valor da entrada
            </label>

            <input
              type="number"
              inputMode="numeric"
              placeholder="Ex.: 15000"
              value={sale.down_payment}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  down_payment: e.target.value,
                }))
              }
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Forma de pagamento
            </label>

            <select
              value={sale.payment_method}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  payment_method: e.target.value,
                }))
              }
              className="w-full rounded-lg border p-3"
            >
              <option>À vista</option>
              <option>Financiado</option>
              <option>Consórcio</option>
            </select>
          </div>
        </div>
      </div>

      {/* CLIENTE */}

      <div className="mt-10">
        <h3 className="mb-4 text-lg font-semibold">
          Cliente
        </h3>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mb-2 block font-medium">
              Nome completo
            </label>

            <input
              type="text"
              autoComplete="name"
              placeholder="Nome completo"
              value={sale.customer_name}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  customer_name: e.target.value,
                }))
              }
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              CPF
            </label>

            <input
              type="text"
              autoComplete="off"
              placeholder="CPF"
              value={sale.customer_document}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  customer_document: e.target.value,
                }))
              }
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Telefone
            </label>

            <input
              type="tel"
              autoComplete="tel"
              placeholder="Telefone"
              value={sale.customer_phone}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  customer_phone: e.target.value,
                }))
              }
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              E-mail
            </label>

            <input
              type="email"
              autoComplete="email"
              placeholder="E-mail"
              value={sale.customer_email}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  customer_email: e.target.value,
                }))
              }
              className="w-full rounded-lg border p-3"
            />
          </div>
        </div>
      </div>

      {/* FINANCIAMENTO */}

      {sale.payment_method === "Financiado" && (
        <div className="mt-10">
          <h3 className="mb-4 text-lg font-semibold">
            Financiamento
          </h3>

          <div className="grid grid-cols-3 gap-6">
            <input
              type="text"
              placeholder="Banco"
              value={sale.bank}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  bank: e.target.value,
                }))
              }
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              inputMode="numeric"
              placeholder="Parcelas"
              value={sale.installments}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  installments: e.target.value,
                }))
              }
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              inputMode="numeric"
              placeholder="Valor da parcela"
              value={sale.installment_value}
              onChange={(e) =>
                setSale((old) => ({
                  ...old,
                  installment_value: e.target.value,
                }))
              }
              className="rounded-lg border p-3"
            />
          </div>
        </div>
      )}

      {/* OBSERVAÇÕES */}

      <div className="mt-10">
        <h3 className="mb-4 text-lg font-semibold">
          Observações
        </h3>

        <textarea
          rows={5}
          value={sale.notes}
          onChange={(e) =>
            setSale((old) => ({
              ...old,
              notes: e.target.value,
            }))
          }
          className="w-full rounded-lg border p-3"
          placeholder="Observações sobre a venda..."
        />
      </div>
    </div>
  );
}