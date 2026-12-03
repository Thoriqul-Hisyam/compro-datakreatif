"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { clinicMatrix, hospitalMatrix, type MatrixSection, type SeriesKey } from "./matrixData";

function Cell({ value }: { value: string }) {
  if (value === "✓")
    return <span className="text-emerald-600 font-extrabold">✓</span>;
  if (value === "◐")
    return <span className="text-amber-600 font-extrabold">◐</span>;
  if (value === "—")
    return <span className="text-foreground/30">—</span>;
  return <span className="text-xs font-semibold text-foreground/70">{value}</span>;
}

function MatrixTable({ section }: { section: MatrixSection }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border/70">
      <table className="w-full min-w-[560px] text-sm border-collapse">
        <thead>
          <tr className="bg-primary text-white">
            <th className="text-left font-bold px-4 py-3 sticky left-0 bg-primary">Modul / Fitur</th>
            {section.columns.map((c) => (
              <th key={c} className="font-bold px-3 py-3 text-center whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {section.rows.map((row) =>
            row.values.length === 0 ? (
              <tr key={row.label} className="bg-surface-dim">
                <td
                  colSpan={section.columns.length + 1}
                  className="px-4 py-2.5 font-extrabold text-primary text-xs uppercase tracking-wider"
                >
                  {row.label}
                </td>
              </tr>
            ) : (
              <tr key={row.label} className="border-t border-border/50 hover:bg-surface-dim/60">
                <td className="px-4 py-2.5 text-foreground/80 font-medium sticky left-0 bg-surface">
                  {row.label}
                </td>
                {row.values.map((v, i) => (
                  <td key={i} className="px-3 py-2.5 text-center">
                    <Cell value={v} />
                  </td>
                ))}
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function PackageMatrixModal({
  open,
  onClose,
  series,
  onSeriesChange,
}: {
  open: boolean;
  onClose: () => void;
  series: SeriesKey;
  onSeriesChange: (s: SeriesKey) => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const section = series === "clinic" ? clinicMatrix : hospitalMatrix;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Matrix Fitur SIMRS.ID"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative w-full max-w-5xl max-h-[88vh] flex flex-col bg-surface rounded-3xl border border-border shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-border/60">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Matrix Fitur
            </span>
            <h3 className="text-xl md:text-2xl font-extrabold text-foreground mt-1">
              Perbandingan Fitur per Paket
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup matrix"
            className="shrink-0 w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Series tabs */}
        <div className="flex gap-2 px-6 pt-5">
          {(
            [
              { key: "clinic", label: "Clinic Series" },
              { key: "hospital", label: "Hospital Series" },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => onSeriesChange(t.key)}
              className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
                series === t.key
                  ? "bg-primary text-white border-primary"
                  : "bg-surface text-foreground/70 border-border hover:bg-surface-dim"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto p-6 pt-4">
          <MatrixTable section={section} />

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-foreground/70">
            <span>
              <b className="text-emerald-600">✓</b> Termasuk
            </span>
            <span>
              <b className="text-amber-600">◐</b> Terbatas / add-on
            </span>
            <span>
              <b className="text-foreground/40">—</b> Tidak termasuk
            </span>
            <span>
              <b>Dasar</b> Fungsi dasar, kemampuan lanjut dapat memerlukan upgrade
            </span>
          </div>
          <p className="mt-4 text-[11px] text-foreground/50 leading-relaxed">
            Matrix bersifat rancangan pembagian fitur. Ketersediaan final, batasan lisensi, dan
            integrasi ditentukan melalui assessment dan penawaran resmi.
          </p>
        </div>
      </div>
    </div>
  );
}
