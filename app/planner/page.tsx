"use client";

import dynamic from "next/dynamic";

const SpacePlanner = dynamic(() => import("@/components/planner/SpacePlanner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[50svh] items-center justify-center bg-charcoal">
      <p className="text-center text-sm tracking-wide text-ivory/50">
        Loading LuxLayer 3D Planner…
      </p>
    </div>
  ),
});

export default function PlannerPage() {
  return (
    <main className="h-[100svh] w-full overflow-hidden pt-16 md:pt-[4.5rem]">
      <SpacePlanner />
    </main>
  );
}
