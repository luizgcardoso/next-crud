"use client";
import Titulo from "./Titulo";

interface LayoutProps {
  children: any;
  titulo: string;
}

export default function Layout({ children, titulo }: LayoutProps) {
  return (
    <div className="flex flex-col w-2/3 bg-white text-gray-800 rounded-md">
      <Titulo>{titulo}</Titulo>
      <div className="p-7">{children}</div>
    </div>
  );
}
