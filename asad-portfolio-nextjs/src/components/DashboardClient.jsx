"use client";

import dynamic from "next/dynamic";

const PortfolioDashboard = dynamic(() => import("./PortfolioDashboard"), {
  ssr: false,
  loading: () => (
    <div
      suppressHydrationWarning
      style={{ minHeight: "100vh" }}
      aria-busy="true"
    />
  ),
});

export default function DashboardClient() {
  return <PortfolioDashboard />;
}
