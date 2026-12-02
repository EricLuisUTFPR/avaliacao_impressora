import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PrinterForm } from "@/components/printer-form";

export default function NovaImpressoraPage() {
  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Cadastrar impressora</CardTitle>
        <CardDescription>Informe a marca e o modelo.</CardDescription>
      </CardHeader>
      <CardContent>
        <PrinterForm />
      </CardContent>
    </Card>
  );
}
