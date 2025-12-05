import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CoordinatorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-6">
                <Link href="/coordinator/dashboard" className="flex items-center gap-2 font-semibold">
                    <span className="text-xl font-bold tracking-tight">JPEducation</span>
                    <span className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">Coordenador</span>
                </Link>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium ml-6">
                    <Link href="/coordinator/dashboard" className="text-foreground transition-colors hover:text-foreground/80">
                        Dashboard
                    </Link>
                    <Link href="/coordinator/teachers" className="text-muted-foreground transition-colors hover:text-foreground/80">
                        Professores
                    </Link>
                    <Link href="/coordinator/students" className="text-muted-foreground transition-colors hover:text-foreground/80">
                        Alunos
                    </Link>
                    <Link href="/coordinator/classes" className="text-muted-foreground transition-colors hover:text-foreground/80">
                        Turmas
                    </Link>
                </nav>
                <div className="ml-auto flex items-center gap-4">
                    <div className="text-sm text-muted-foreground hidden sm:block">
                        Olá, <span className="font-medium text-foreground">Maria Coordenadora</span>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                        <Link href="/login">Sair</Link>
                    </Button>
                </div>
            </header>
            <main className="flex-1 bg-muted/10 p-6 md:p-10">
                <div className="mx-auto max-w-6xl space-y-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
