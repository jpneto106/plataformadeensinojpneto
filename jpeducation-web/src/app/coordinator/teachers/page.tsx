import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function CoordinatorTeachersPage() {
    const teachers = [
        { name: "Carlos Oliveira", subject: "Matemática", email: "professor@escola.com" },
        { name: "Ana Santos", subject: "Português", email: "ana@escola.com" },
        { name: "Roberto Silva", subject: "História", email: "roberto@escola.com" },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Professores</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {teachers.map((teacher, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Avatar>
                                <AvatarFallback>{teacher.name.substring(0, 2)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-base">{teacher.name}</CardTitle>
                                <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground">{teacher.email}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
