"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useState } from "react";
import { register } from "@/services/api";

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        birthDate: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleRegister = async () => {
        setError("");
        setLoading(true);

        if (!formData.name || !formData.email || !formData.password || !formData.birthDate) {
            setError("Preencha os campos obrigatórios (*)");
            setLoading(false);
            return;
        }

        try {
            await register(formData);
            // Auto login or redirect to login? Let's redirect to login for simplicity or assume register logs in.
            // The backend register implementation calls login(), so it returns the token.
            // But let's just redirect to login to be safe/simple flow for now, or direct to dashboard.
            // Since backend return token, we can treat it as login.

            // For now, let's redirect to login with a success message or just auto-login.
            // The backend returns { access_token, user }.
            // Let's rely on the user manually logging in to verify everything works as expected, 
            // OR store token. Let's redirect to login for clarity.
            router.push('/login?role=student');
        } catch (err) {
            setError("Erro ao realizar cadastro. Verifique os dados e tente novamente.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/50 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold">Cadastro de Aluno</CardTitle>
                    <CardDescription>
                        Crie sua conta para acessar a plataforma
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
                            {error}
                        </div>
                    )}
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome Completo *</Label>
                        <Input id="name" placeholder="Seu nome" value={formData.name} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">E-mail *</Label>
                        <Input id="email" type="email" placeholder="seu@email.com" value={formData.email} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Senha *</Label>
                        <Input id="password" type="password" value={formData.password} onChange={handleChange} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="phone">Telefone</Label>
                            <Input id="phone" placeholder="(11) 99999-9999" value={formData.phone} onChange={handleChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="birthDate">Data de Nasc. *</Label>
                            <Input id="birthDate" type="date" value={formData.birthDate} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="address">Endereço</Label>
                        <Input id="address" placeholder="Rua, Número, Bairro" value={formData.address} onChange={handleChange} />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button className="w-full" onClick={handleRegister} disabled={loading}>
                        {loading ? "Cadastrando..." : "Criar Conta"}
                    </Button>
                    <div className="text-center text-sm text-muted-foreground">
                        Já tem uma conta?{" "}
                        <Link href="/login" className="text-primary hover:underline">
                            Entrar
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
