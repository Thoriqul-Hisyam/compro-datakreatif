"use client";

import { createContext, useContext, useState, type ReactNode, type SubmitEvent } from "react";
import { X } from "lucide-react";

const WHATSAPP_NUMBER = "6285284005300";

type LeadCaptureContextType = {
  openLeadForm: (source: string) => void;
};

const LeadCaptureContext = createContext<LeadCaptureContextType | null>(null);

export function useLeadForm() {
  const ctx = useContext(LeadCaptureContext);
  if (!ctx) {
    throw new Error("useLeadForm must be used within LeadCaptureProvider");
  }
  return ctx;
}

export function LeadCaptureProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("");
  const [nama, setNama] = useState("");
  const [faskes, setFaskes] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const openLeadForm = (src: string) => {
    setSource(src);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setNama("");
    setFaskes("");
    setWhatsapp("");
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();

    // Fire-and-forget: tidak di-await agar window.open di bawah masih dianggap
    // hasil langsung dari klik pengguna (browser memblokir popup yang terbuka
    // setelah sebuah await/async gap).
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, faskes, whatsapp, source }),
    }).catch(() => {
      // Jangan blokir lead ke WA meskipun gagal tersimpan ke sheet.
    });

    const lines = [
      "Halo Tim SIMRS.ID, saya ingin bertanya lebih lanjut.",
      "",
      `*Nama:* ${nama}`,
      `*Faskes/RS:* ${faskes}`,
      `*No. WhatsApp:* ${whatsapp}`,
      `*Sumber:* ${source}`,
    ];
    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");

    close();
  };

  return (
    <LeadCaptureContext.Provider value={{ openLeadForm }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative w-full max-w-md bg-surface rounded-3xl shadow-2xl p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Tutup"
              className="absolute top-5 right-5 text-foreground/40 hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
              <span className="text-xs font-bold tracking-wide text-green-600 uppercase">Chat via WhatsApp</span>
            </div>

            <h3 className="text-xl font-extrabold text-foreground mb-1.5">Isi Data Diri Dulu, Yuk</h3>
            <p className="text-sm text-foreground/60 mb-6 leading-relaxed">
              Agar tim kami bisa langsung membantu kebutuhan Faskes Anda saat chat di WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground/80 ml-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: dr. John Doe"
                  className="w-full bg-surface-dim border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground/80 ml-1">Nama Faskes / Rumah Sakit</label>
                <input
                  type="text"
                  required
                  value={faskes}
                  onChange={(e) => setFaskes(e.target.value)}
                  placeholder="Contoh: RSUD Pratama"
                  className="w-full bg-surface-dim border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground/80 ml-1">Nomor WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Contoh: 085284005300"
                  className="w-full bg-surface-dim border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-xl transition-colors duration-300 shadow-lg shadow-green-500/20 flex justify-center items-center text-sm"
              >
                <svg className="w-5 h-5 mr-2 fill-current" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.049.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path>
                </svg>
                Lanjut ke WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </LeadCaptureContext.Provider>
  );
}
