import React from "react";
import Header from "../../Components/Home/Header";
import Recent from "../../Components/Home/Recent";

export default function Home() {
  return (
    <main>
      <Header />
      <div className="w-full max-w-7xl mx-auto gap-4">
        <Recent />
      </div>
    </main>
  );
}
