"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Suspense, useState } from "react";
import { login } from "@/services/api";

function LoginForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const role = searchParams.get("role") || "student";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const roleLabels: Record<string, string> = {
        student: "Aluno",
        teacher: "Professor",
        coordinator: "Coordenador",
    };

    const label = roleLabels[role] || "Usuário";

    const handleLogin = async () => {
        setError("");
        setLoading(true);
        try {
            const data = await login(email, password);
            // Store token (in a real app, use httpOnly cookies via server action or API route)
            document.cookie = `token=${data.access_token}; path=/; max-age=3600`;

            // Redirect based on role
            if (data.user.role === 'STUDENT') router.push('/student/dashboard');
            else if (data.user.role === 'TEACHER') router.push('/teacher/dashboard');
            else if (data.user.role === 'COORDINATOR') router.push('/coordinator/dashboard');
            else router.push('/');

        } catch (err) {
            setError("Credenciais inválidas. Tente novamente.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/50 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold">Login de {label}</CardTitle>
                    <CardDescription>
                        Entre com suas credenciais para acessar a plataforma
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
                            {error}
                        </div>
                    )}
                    <div className="space-y-2">
                        <Label htmlFor="email">
                            {role === "student" ? "E-mail (temporário, use aluno@escola.com)" : "E-mail Institucional"}
                        </Label>
                        <Input
                            id="email"
                            placeholder={role === "student" ? "aluno@escola.com" : "nome@escola.com"}
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Senha</Label>
                            <Link
                                href="/forgot-password"
                                className="text-xs text-primary underline-offset-4 hover:underline"
                            >
                                Esqueceu a senha?
                            </Link>
                        </div>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button className="w-full" onClick={handleLogin} disabled={loading}>
                        {loading ? "Entrando..." : "Entrar"}
                    </Button>
                    <div className="text-center text-sm text-muted-foreground">
                        <Link href="/" className="hover:text-primary">
                            Voltar para a tela inicial
                        </Link>
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                        Não tem uma conta?{" "}
                        <Link href="/register" className="text-primary hover:underline">
                            Cadastre-se
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <LoginForm />
        </Suspense>
    );
}
