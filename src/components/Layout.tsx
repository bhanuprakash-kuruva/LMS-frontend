import type { ReactNode } from "react";
import Navbar from "./Navbar";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        {children}
      </div>
    </>
  );
}