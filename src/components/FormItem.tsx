"use client";

interface FormItemProps {
  texto: string;
  tipo?: "text" | "number";
  valor: any;
  somenteLeitura?: boolean;
  valorAlterado?: (valor: any) => void;
}
export default function FormItem({
  texto,
  tipo,
  valor,
  somenteLeitura,
  valorAlterado,
}: FormItemProps) {
  return (
    <div className="flex flex-col mb-4">
      <label className="mb-2 font-bold text-lg text-gray-800">{texto}</label>
      <input
        type={tipo ?? "text"}
        value={valor}
        readOnly={somenteLeitura}
        onChange={(evento) => valorAlterado?.(evento.target.value)}
        className={`border border-blue-500 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-900
           ${somenteLeitura ? "" : "focus:bg-gray-100"} `}
      />
    </div>
  );
}
