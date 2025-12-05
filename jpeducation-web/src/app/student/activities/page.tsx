import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function StudentActivitiesPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Atividades Pendentes</h1>
            <div className="grid gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Lista de Exercícios - Frações</CardTitle>
                        <Badge variant="destructive">Pendente</Badge>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Matemática - Prof. Carlos</p>
                        <p className="text-sm">Entrega até: 10/12/2024</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Leitura - Dom Casmurro</CardTitle>
                        <Badge variant="secondary">Em progresso</Badge>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Português - Prof. Ana</p>
                        <p className="text-sm">Entrega até: 15/12/2024</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
