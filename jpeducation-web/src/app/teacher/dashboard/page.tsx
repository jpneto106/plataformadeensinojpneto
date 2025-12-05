import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, Users, FileText, Clock } from "lucide-react";

const recentActivities = [
    {
        id: "1",
        title: "Equações de 2º Grau",
        class: "9º Ano A",
        submitted: 25,
        total: 30,
        pendingCorrection: 5,
    },
    {
        id: "2",
        title: "Trigonometria Básica",
        class: "9º Ano B",
        submitted: 28,
        total: 32,
        pendingCorrection: 0,
    },
    {
        id: "3",
        title: "Introdução a Funções",
        class: "8º Ano A",
        submitted: 15,
        total: 30,
        pendingCorrection: 15,
    }
];

export default function TeacherDashboard() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Painel do Professor</h1>
                    <p className="text-muted-foreground">Gerencie suas turmas e correções.</p>
                </div>
                <Button asChild>
                    <Link href="/teacher/activities/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Nova Atividade
                    </Link>
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">120</div>
                        <p className="text-xs text-muted-foreground">Em 4 turmas</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Atividades Ativas</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">8</div>
                        <p className="text-xs text-muted-foreground">2 encerram hoje</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pendentes de Correção</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">20</div>
                        <p className="text-xs text-muted-foreground">Necessitam atenção</p>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight">Atividades Recentes</h2>
                <div className="grid gap-4">
                    {recentActivities.map((activity) => (
                        <Card key={activity.id}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <div className="space-y-1">
                                    <CardTitle className="text-base">{activity.title}</CardTitle>
                                    <CardDescription>{activity.class}</CardDescription>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/teacher/activities/${activity.id}`}>Gerenciar</Link>
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="flex flex-col">
                                        <span className="text-muted-foreground">Entregues</span>
                                        <span className="font-medium">{activity.submitted}/{activity.total}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-muted-foreground">Pendentes</span>
                                        <span className="font-medium text-yellow-600">{activity.pendingCorrection}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-muted-foreground">Status</span>
                                        <span className="font-medium text-green-600">Ativo</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
