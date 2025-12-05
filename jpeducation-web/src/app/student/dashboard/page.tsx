import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Mock data for activities
const activities = [
    {
        id: "1",
        title: "Equações de 2º Grau",
        subject: "Matemática",
        teacher: "Prof. Carlos",
        dueDate: "2024-11-25T23:59:00",
        status: "pending", // pending, submitted, graded, late
    },
    {
        id: "2",
        title: "Redação: O futuro da tecnologia",
        subject: "Português",
        teacher: "Profa. Ana",
        dueDate: "2024-11-28T23:59:00",
        status: "pending",
    },
    {
        id: "3",
        title: "Revolução Francesa",
        subject: "História",
        teacher: "Prof. Roberto",
        dueDate: "2024-11-20T23:59:00",
        status: "late",
    },
    {
        id: "4",
        title: "Leis de Newton",
        subject: "Física",
        teacher: "Profa. Julia",
        dueDate: "2024-11-15T23:59:00",
        status: "graded",
        grade: 8.5,
    }
];

function ActivityStatus({ status, grade }: { status: string, grade?: number }) {
    if (status === "graded") {
        return <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">Nota: {grade}</span>;
    }
    if (status === "submitted") {
        return <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">Enviado</span>;
    }
    if (status === "late") {
        return <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">Atrasado</span>;
    }
    return <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">Pendente</span>;
}

export default function StudentDashboard() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Bem-vindo de volta! Aqui estão suas atividades recentes.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Atividades Pendentes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Para esta semana</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Média Geral</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">8.2</div>
                        <p className="text-xs text-muted-foreground">+0.5 desde o último bimestre</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Próximo Prazo</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Amanhã</div>
                        <p className="text-xs text-muted-foreground">Matemática - 23:59</p>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight">Suas Atividades</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {activities.map((activity) => (
                        <Card key={activity.id} className="flex flex-col">
                            <CardHeader>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{activity.subject}</span>
                                    <ActivityStatus status={activity.status} grade={activity.grade} />
                                </div>
                                <CardTitle className="line-clamp-1 text-lg">{activity.title}</CardTitle>
                                <CardDescription>Prof. {activity.teacher}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <div className="text-sm text-muted-foreground">
                                    <p>Entrega: {new Date(activity.dueDate).toLocaleDateString('pt-BR')}</p>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" variant={activity.status === 'graded' ? "secondary" : "default"} asChild>
                                    <Link href={`/student/activities/${activity.id}`}>
                                        {activity.status === 'graded' ? 'Ver Correção' : 'Ver Detalhes'}
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
