"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useState } from "react";
import { forgotPassword } from "@/services/api";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRecover = async () => {
        setError("");
        setMessage("");
        setLoading(true);

        if (!email) {
            setError("Por favor, informe seu e-mail.");
            setLoading(false);
            return;
        }

        try {
            const data = await forgotPassword(email);
            // In a real app we wouldn't show the password, but the user asked for "simplicity" and simulation.
            // The backend returns { message, newPasswordDebug }. 
            // I'll show the message and IF newPasswordDebug exists (dev mode), I might log it or show it in a dev hint.
            // For the user request "recuperação do acesso enviando para ela uma email", showing a success message is correct.
            setMessage(data.message);
            if (data.newPasswordDebug) {
                console.log("DEBUG: New Password", data.newPasswordDebug);
                // Optionally show it for this demo if needed, but let's stick to console or clean UI.
                // The user said "enviando para ela uma email". 
                // I will mimic this by alerting: "E-mail enviado com sucesso (Verifique o console para a senha simulada)"
                alert(`E-mail de recuperação enviado! (Simulação: Sua nova senha é: ${data.newPasswordDebug})`);
            }
        } catch (err) {
            setError("Erro ao solicitar recuperação. Tente novamente.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/50 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold">Recuperar Senha</CardTitle>
                    <CardDescription>
                        Informe seu e-mail para receber uma nova senha
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
                            {error}
                        </div>
                    )}
                    {message && (
                        <div className="p-3 text-sm text-green-500 bg-green-50 rounded-md">
                            {message}
                        </div>
                    )}
                    <div className="space-y-2">
                        <Label htmlFor="email">E-mail</Label>
                        <Input
                            id="email"
                            placeholder="seu@email.com"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button className="w-full" onClick={handleRecover} disabled={loading}>
                        {loading ? "Enviando..." : "Enviar Nova Senha"}
                    </Button>
                    <div className="text-center text-sm text-muted-foreground">
                        <Link href="/login" className="hover:text-primary">
                            Voltar para o Login
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
