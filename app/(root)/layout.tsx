"use client";
import { useState } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);

  return (
    <>
      {/* Always render main content (no fade) */}
      <main className="relative z-0">
        <Navbar/>
        {children}
        
      </main>

      {/* Preloader sits *on top* until it animates away */}
      {!done && (
        <div className="fixed inset-0 z-[9999]">
          <Preloader onComplete={() => setDone(true)} />
        </div>
      )}
    </>
  );
}
