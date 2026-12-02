"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { excluirImpressora, listarImpressoras, type Impressora } from "@/lib/api";

export function PrinterList() {
  const [impressoras, setImpressoras] = useState<Impressora[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [alvo, setAlvo] = useState<Impressora | null>(null);
  const [excluindo, setExcluindo] = useState(false);

  const carregar = useCallback(async () => {
    setErro(null);
    try {
      setImpressoras(await listarImpressoras());
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar os impressoras.");
      setImpressoras([]);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function confirmarExclusao() {
    if (!alvo) return;
    setExcluindo(true);
    try {
      await excluirImpressora(alvo.id);
      setImpressoras((atual) => (atual ?? []).filter((c) => c.id !== alvo.id));
      toast.success("Impressora excluída.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Não foi possível excluir.");
    } finally {
      setExcluindo(false);
      setAlvo(null);
    }
  }

  if (impressoras === null) {
    return (
      <p className="flex items-center gap-2 py-10 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Carregando impressoras…
      </p>
    );
  }

  if (erro) {
    return (
      <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm">
        <p className="font-medium text-destructive">{erro}</p>
        <Button variant="outline" size="sm" className="mt-3" onClick={carregar}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (impressoras.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-10 text-center">
        <p className="text-muted-foreground">Nenhuma impressora cadastrada ainda.</p>
        <Button asChild className="mt-4">
          <Link href="/impressoras/novo"><Plus className="h-4 w-4" aria-hidden /> Cadastrar a primeira impressora</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-20">ID</TableHead>
              <TableHead>Marca</TableHead>
              <TableHead>Modelo</TableHead>
              <TableHead className="w-28 text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {impressoras.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="text-muted-foreground">{c.id}</TableCell>
                <TableCell className="font-medium">{c.marca}</TableCell>
                <TableCell>{c.modelo}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button asChild variant="ghost" size="icon" aria-label={`Alterar ${c.marca} ${c.modelo}`}>
                      <Link href={`/impressoras/${c.id}/editar`}><Pencil className="h-4 w-4" /></Link>
                    </Button>
                    <Button variant="ghost" size="icon" aria-label={`Excluir ${c.marca} ${c.modelo}`} onClick={() => setAlvo(c)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!alvo} onOpenChange={(o) => !o && !excluindo && setAlvo(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir impressora?</AlertDialogTitle>
            <AlertDialogDescription>
              {alvo?.marca} {alvo?.modelo} será removida permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={excluindo}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={excluindo}
              onClick={(e) => { e.preventDefault(); confirmarExclusao(); }}
            >
              {excluindo ? "Excluindo…" : "Excluir"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
