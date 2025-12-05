import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CoordinatorClassesPage() {
    const classes = [
        { name: "6º Ano A", students: 25, teacher: "Carlos Oliveira" },
        { name: "6º Ano B", students: 23, teacher: "Ana Santos" },
        { name: "7º Ano A", students: 28, teacher: "Roberto Silva" },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Turmas</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {classes.map((cls, i) => (
                    <Card key={i}>
                        <CardHeader>
                            <CardTitle>{cls.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Alunos:</span>
                                    <span className="font-medium">{cls.students}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Regente:</span>
                                    <span className="font-medium">{cls.teacher}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
