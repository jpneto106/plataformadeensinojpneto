import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function TeacherActivitiesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Minhas Atividades</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Nova Atividade
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Atividades Ativas</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-sm">Nenhuma atividade cadastrada no momento.</p>
                </CardContent>
            </Card>
        </div>
    );
}
