"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import ModuleCard from "./ModuleCard";
import "./ModuleGrid.css";

interface Module {
  title: string;
  image: string;
  href: string;
}

interface ModuleGridProps {
  modules: Module[];
  searchLabel?: string;
}

export default function ModuleGrid({
  modules,
  searchLabel = "Search Link",
}: ModuleGridProps) {
  const [search, setSearch] = useState("");

  const filtered = modules.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="sbjit-module-grid">
      <div className="sbjit-search-wrap">
        <div className="sbjit-search-field">
          <input
            type="text"
            placeholder={searchLabel}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sbjit-search-input"
          />
          <Search size={18} className="sbjit-search-icon" />
        </div>
      </div>

      <div className="sbjit-grid">
        {filtered.map((mod, i) => (
          <ModuleCard
            key={i}
            title={mod.title}
            image={mod.image}
            href={mod.href}
          />
        ))}
      </div>
    </div>
  );
}
