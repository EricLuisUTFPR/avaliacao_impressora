import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EditPrinter } from "@/components/edit-printer";

export default function EditarImpressoraPage({ params }: { params: { id: string } }) {
  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Alterar impressora</CardTitle>
        <CardDescription>Corrija os dados e salve.</CardDescription>
      </CardHeader>
      <CardContent>
        <EditPrinter id={params.id} />
      </CardContent>
    </Card>
  );
}
