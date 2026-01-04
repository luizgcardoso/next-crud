"use client";
interface BotaoProps {
  children: any;
  className?: string;
  cor?: "blue" | "green" | "yellow" | "red" | "gray" | "purple";
  onClick?: () => void;
}

const cores = {
  blue: "from-blue-400 to-blue-700",
  green: "from-green-400 to-green-700",
  yellow: "from-yellow-400 to-yellow-700",
  red: "from-red-400 to-red-700",
  gray: "from-gray-400 to-gray-700",
  purple: "from-purple-400 to-purple-700",
};
export default function Botao({
  children,
  className = "",
  cor = "blue",
  onClick,
}: BotaoProps) {
  const corClasse = cores[cor] || cores.blue; // fallback seguro
  return (
    <button
      onClick={onClick}
      className={`bg-gradient-to-r ${corClasse} text-white px-4 py-2 rounded-md ${className}`}
    >
      {children}
    </button>
  );
}
