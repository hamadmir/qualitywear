import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Track your Quality Wear order and open your order chat with your order number and phone number.",
  alternates: { canonical: "/track" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
