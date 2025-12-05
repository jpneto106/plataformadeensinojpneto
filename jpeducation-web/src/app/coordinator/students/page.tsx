import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function CoordinatorStudentsPage() {
    // Mock data
    const students = Array.from({ length: 10 }).map((_, i) => ({
        name: `Aluno ${i + 1}`,
        class: i % 2 === 0 ? "6º Ano A" : "7º Ano B",
        email: `aluno${i + 1}@escola.com`
    }));

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Alunos</h1>
            <div className="rounded-md border bg-card">
                <div className="p-4">
                    <div className="space-y-4">
                        {students.map((student, i) => (
                            <div key={i} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                                <div className="flex items-center gap-4">
                                    <Avatar>
                                        <AvatarFallback>{student.name.substring(0, 1)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{student.name}</p>
                                        <p className="text-sm text-muted-foreground">{student.email}</p>
                                    </div>
                                </div>
                                <div className="text-sm font-medium">{student.class}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
