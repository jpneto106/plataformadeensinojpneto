"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Calendar, FileText, Link as LinkIcon, Upload, Paperclip, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

// Mock data - In a real app, fetch based on ID
const activityData = {
    id: "1",
    title: "Equações de 2º Grau",
    description: `
    <p>Olá alunos,</p>
    <p>Por favor, resolvam os exercícios das páginas 45 a 48 do livro didático.</p>
    <p>Além disso, assistam ao vídeo complementar sobre a Fórmula de Bhaskara.</p>
    <p><strong>Instruções de entrega:</strong></p>
    <ul>
      <li>Tire fotos legíveis do caderno ou escaneie as folhas.</li>
      <li>Gere um único arquivo PDF se possível.</li>
    </ul>
  `,
    subject: "Matemática",
    teacher: "Prof. Carlos",
    dueDate: "2024-11-25T23:59:00",
    points: 10.0,
    attachments: [
        { name: "Lista_Extra_Exercicios.pdf", url: "#", type: "file" },
        { name: "Vídeo Aula - Bhaskara", url: "#", type: "video" }
    ],
    status: "pending", // pending, submitted, graded
    submission: null
};

export default function ActivityDetailsPage() {
    const params = useParams();
    const [file, setFile] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Mock submission handler
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1500);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    if (isSubmitted) {
        return (
            <div className="max-w-3xl mx-auto space-y-6">
                <Link href="/student/dashboard" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para o Dashboard
                </Link>

                <Card className="border-green-200 bg-green-50 dark:bg-green-900/20">
                    <CardContent className="pt-6 flex flex-col items-center text-center space-y-4">
                        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                            <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-green-800 dark:text-green-300">Atividade Enviada com Sucesso!</h2>
                            <p className="text-green-700 dark:text-green-400 mt-1">O professor receberá sua entrega em breve.</p>
                        </div>
                        <Button variant="outline" className="border-green-200 text-green-700 hover:bg-green-100" asChild>
                            <Link href="/student/dashboard">Voltar para Atividades</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <Link href="/student/dashboard" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Link>
                <span className="text-sm font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {activityData.subject}
                </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Left Column: Activity Details */}
                <div className="md:col-span-2 space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">{activityData.title}</h1>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>Entrega: {new Date(activityData.dueDate).toLocaleDateString()}</span>
                            </div>
                            <div>•</div>
                            <div>Prof. {activityData.teacher}</div>
                            <div>•</div>
                            <div>Valor: {activityData.points} pts</div>
                        </div>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Descrição</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className="prose prose-sm dark:prose-invert max-w-none"
                                dangerouslySetInnerHTML={{ __html: activityData.description }}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Materiais de Apoio</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-2">
                            {activityData.attachments.map((file, idx) => (
                                <div key={idx} className="flex items-center p-3 rounded-md border bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                                    {file.type === 'video' ? (
                                        <LinkIcon className="h-5 w-5 text-blue-500 mr-3" />
                                    ) : (
                                        <FileText className="h-5 w-5 text-orange-500 mr-3" />
                                    )}
                                    <div className="flex-1 text-sm font-medium">{file.name}</div>
                                    <Button variant="ghost" size="sm">Abrir</Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Submission Form */}
                <div className="md:col-span-1">
                    <Card className="sticky top-24">
                        <CardHeader>
                            <CardTitle>Sua Entrega</CardTitle>
                            <CardDescription>Envie seu trabalho antes do prazo.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form id="submission-form" onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="file-upload">Arquivo</Label>
                                    <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer relative">
                                        <input
                                            id="file-upload"
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={handleFileChange}
                                        />
                                        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                                        <span className="text-sm font-medium text-muted-foreground">
                                            {file ? file.name : "Clique para upload"}
                                        </span>
                                        <span className="text-xs text-muted-foreground mt-1">Max 50MB</span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="link">Link Externo (Opcional)</Label>
                                    <div className="relative">
                                        <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input id="link" placeholder="https://drive.google.com/..." className="pl-9" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="comments">Comentários</Label>
                                    <Textarea id="comments" placeholder="Alguma observação para o professor?" />
                                </div>
                            </form>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" form="submission-form" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? "Enviando..." : "Enviar Atividade"}
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
