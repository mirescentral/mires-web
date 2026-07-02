"use client";

import { Trash2 } from "lucide-react";

export default function BotonEliminarEvento({ titulo }: { titulo: string }) {
  return (
    <button
      type="submit"
      aria-label={`Eliminar el evento ${titulo}`}
      onClick={(event) => {
        if (!window.confirm(`¿Seguro que deseas eliminar el evento ${titulo}?`)) {
          event.preventDefault();
        }
      }}
      className="rounded-full bg-red-50 p-2 text-red-600 transition-colors hover:text-red-700"
    >
      <Trash2 aria-hidden="true" size={16} />
    </button>
  );
}
