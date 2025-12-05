import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/50">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-background p-10 shadow-xl border border-border">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-primary">JPEducation</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Plataforma de Ensino Digital
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Acesse sua conta</h2>
            <p className="text-sm text-muted-foreground">
              Selecione seu perfil para continuar
            </p>
          </div>

          <div className="grid gap-4">
            <Link
              href="/login?role=student"
              className="flex w-full items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Sou Aluno
            </Link>
            <Link
              href="/login?role=teacher"
              className="flex w-full items-center justify-center rounded-lg bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              Sou Professor
            </Link>
            <Link
              href="/login?role=coordinator"
              className="flex w-full items-center justify-center rounded-lg border border-input bg-background px-4 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Sou Coordenador
            </Link>
          </div>
        </div>
      </div>

      <footer className="mt-10 text-center text-xs text-muted-foreground">
        &copy; 2024 JPEducation. Todos os direitos reservados.
      </footer>
    </div>
  );
}
