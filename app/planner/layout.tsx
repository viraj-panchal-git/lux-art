import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D Space Planner | LuxLayer Interiors",
  description:
    "Design your room in 3D with the LuxLayer Planner — place furniture, export your layout, or send it to our studio on WhatsApp.",
};

export default function PlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
