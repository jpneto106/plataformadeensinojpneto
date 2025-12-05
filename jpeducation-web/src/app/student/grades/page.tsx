import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentGradesPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Meu Boletim</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Notas do 4º Bimestre</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Disciplina</TableHead>
                                <TableHead>Atividades</TableHead>
                                <TableHead>Prova</TableHead>
                                <TableHead className="text-right">Média Final</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell className="font-medium">Matemática</TableCell>
                                <TableCell>8.5</TableCell>
                                <TableCell>7.0</TableCell>
                                <TableCell className="text-right">7.8</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">Português</TableCell>
                                <TableCell>9.0</TableCell>
                                <TableCell>8.5</TableCell>
                                <TableCell className="text-right">8.8</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">História</TableCell>
                                <TableCell>7.5</TableCell>
                                <TableCell>8.0</TableCell>
                                <TableCell className="text-right">7.8</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
