"use client";

import dynamic from "next/dynamic";

// Page sirf browser mein render hota hai (ssr: false), isliye server HTML aur client
// ke beech mismatch ho hi nahi sakta (browser extensions, localStorage, Date, etc.)
const PortfolioHome = dynamic(() => import("./PortfolioHome"), {
  ssr: false,
  loading: () => (
    <div
      suppressHydrationWarning
      style={{ minHeight: "100vh" }}
      aria-busy="true"
    />
  ),
});

export default function HomeClient() {
  return <PortfolioHome />;
}
