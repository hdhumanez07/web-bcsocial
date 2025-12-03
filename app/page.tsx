"use client";
import { Building2, Package, UserPlus, Shield, Zap, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-background via-background to-muted/20">
      {}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/95 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Building2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">BC Social</h1>
                <p className="text-xs text-muted-foreground">
                  Banco Caja Social
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" asChild>
                <Link href="/login">Iniciar Sesión</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Registrarse</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
      {}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-block">
            <span className="bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full border border-primary/20">
              Plataforma Bancaria Digital
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
            Gestión Bancaria
            <span className="block bg-linear-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              Moderna y Segura
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Administra productos financieros y procesos de onboarding con
            tecnología de punta y máxima seguridad
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button size="lg" asChild className="text-base">
              <Link href="/dashboard">
                <Zap className="mr-2 h-5 w-5" />
                Ir al Dashboard
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">Conocer Más</Link>
            </Button>
          </div>
        </div>
      </section>
      {}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">
            Funcionalidades Principales
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Sistema completo de gestión bancaria con las mejores prácticas de
            seguridad y escalabilidad
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="bg-card/50 backdrop-blur border-border/50 hover:bg-card/80 transition-all hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Gestión de Productos</CardTitle>
              <CardDescription>
                CRUD completo de productos financieros con validaciones y soft
                delete
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50 hover:bg-card/80 transition-all hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <UserPlus className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Onboarding Digital</CardTitle>
              <CardDescription>
                Proceso automatizado de vinculación de clientes con encriptación
                de datos sensibles
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50 hover:bg-card/80 transition-all hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Autenticación JWT</CardTitle>
              <CardDescription>
                Sistema seguro con tokens de acceso y refresh, incluye rate
                limiting
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50 hover:bg-card/80 transition-all hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Encriptación AES-256</CardTitle>
              <CardDescription>
                Protección de datos personales (PII) con encriptación de nivel
                bancario
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50 hover:bg-card/80 transition-all hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Arquitectura Enterprise</CardTitle>
              <CardDescription>
                NestJS, TypeORM, PostgreSQL con Docker y principios SOLID
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50 hover:bg-card/80 transition-all hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Tests E2E</CardTitle>
              <CardDescription>
                Cobertura completa de tests unitarios y de integración con Jest
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
      {}
      <footer className="border-t border-border/40 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold">BC Social</p>
                <p className="text-xs text-muted-foreground">
                  Banco Caja Social © 2025
                </p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Desarrollado con Next.js 16, NestJS 11 y PostgreSQL
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
