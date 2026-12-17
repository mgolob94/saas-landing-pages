"use client";

import { useState } from "react";

export default function PhoneReveal({ phone }: { phone: string }) {
  const [shown, setShown] = useState(false);
  return shown ? (
    <a
      href={`tel:${phone.replace(/\s/g, "")}`}
      className="block w-full rounded-lg bg-accent-500 px-4 py-3 text-center text-lg font-bold text-white hover:bg-accent-600"
    >
      📞 {phone}
    </a>
  ) : (
    <button
      type="button"
      onClick={() => setShown(true)}
      className="block w-full rounded-lg bg-accent-500 px-4 py-3 text-center font-bold text-white hover:bg-accent-600"
    >
      📞 Pokaži telefonsko številko
    </button>
  );
}
