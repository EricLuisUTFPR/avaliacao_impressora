"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { alterarImpressora, criarImpressora, type Impressora } from "@/lib/api";

export function PrinterForm({ impressora }: { impressora?: Impressora }) {
  const router = useRouter();
  const [marca, setMarca] = useState(impressora?.marca ?? "");
  const [modelo, setModelo] = useState(impressora?.modelo ?? "");
  const [erros, setErros] = useState<{ marca?: string; modelo?: string }>({});
  const [salvando, setSalvando] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const novosErros: typeof erros = {};
    if (!marca.trim()) novosErros.marca = "Informe a marca.";
    if (!modelo.trim()) novosErros.modelo = "Informe o modelo.";
    setErros(novosErros);
    if (Object.keys(novosErros).length) return;

    setSalvando(true);
    try {
      const dados = { marca: marca.trim(), modelo: modelo.trim() };
      if (impressora) {
        await alterarImpressora(impressora.id, dados);
        toast.success("Impressora alterada.");
      } else {
        await criarImpressora(dados);
        toast.success("Impressora cadastrada.");
      }
      router.push("/impressoras");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Não foi possível salvar.");
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="space-y-2">
        <Label htmlFor="marca">Marca</Label>
        <Input id="marca" value={marca} onChange={(e) => setMarca(e.target.value)} placeholder="Ex.: HP" aria-invalid={!!erros.marca} />
        {erros.marca && <p className="text-sm text-destructive">{erros.marca}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="modelo">Modelo</Label>
        <Input id="modelo" value={modelo} onChange={(e) => setModelo(e.target.value)} placeholder="Ex.: LaserJet Pro M404" aria-invalid={!!erros.modelo} />
        {erros.modelo && <p className="text-sm text-destructive">{erros.modelo}</p>}
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={salvando}>
          {salvando && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {impressora ? "Salvar alterações" : "Cadastrar impressora"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/impressoras")} disabled={salvando}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
