import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TeacherClassesPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Minhas Turmas</h1>
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>6º Ano A - Matemática</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Próxima aula: Segunda-feira, 08:00</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>7º Ano B - Matemática</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Próxima aula: Terça-feira, 10:00</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
