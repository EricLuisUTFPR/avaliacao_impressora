"use client";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { PrinterForm } from "@/components/printer-form";
import { buscarImpressora, type Impressora } from "@/lib/api";

export function EditPrinter({ id }: { id: string }) {
  const [impressora, setImpressora] = useState<Impressora | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    buscarImpressora(id).then(setImpressora).catch((e) => setErro(e instanceof Error ? e.message : "Erro ao carregar."));
  }, [id]);

  if (erro) return <p className="text-sm font-medium text-destructive">{erro}</p>;
  if (!impressora)
    return (
      <p className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Carregando…
      </p>
    );
  return <PrinterForm impressora={impressora} />;
}
