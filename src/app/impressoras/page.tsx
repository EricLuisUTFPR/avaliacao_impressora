import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrinterList } from "@/components/printer-list";

export default function ImpressorasPage() {
  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-semibold">Impressoras</h1>
        <Button asChild>
          <Link href="/impressoras/novo"><Plus className="h-4 w-4" aria-hidden /> Cadastrar impressora</Link>
        </Button>
      </div>
      <PrinterList />
    </section>
  );
}
