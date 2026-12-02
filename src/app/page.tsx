import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <section className="max-w-2xl">
      <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
        Controle as impressoras do seu parque
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Veja todas as impressoras, cadastre novas, corrija marca e modelo ou remova as que saíram de uso.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="default">
          <Link href="/impressoras">Ver impressoras</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/impressoras/novo">Cadastrar impressora</Link>
        </Button>
      </div>
    </section>
  );
}
