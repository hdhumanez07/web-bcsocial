"use client";
import { useState, useEffect } from "react";
import {
  Building2,
  Package,
  UserPlus,
  LogOut,
  Loader2,
  Pencil,
  Trash2,
  Plus,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import {
  productsApi,
  onboardingApi,
  authApi,
  Product,
  Onboarding,
} from "@/lib/api";
type Tab = "productos" | "onboarding";
interface User {
  id: string;
  username: string;
  email: string;
}
export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("productos");
  const [user] = useState<User | null>(() => {
    if (typeof window !== "undefined") {
      const userData = localStorage.getItem("user");
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  });
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
    }
  }, [router]);
  const handleLogout = async () => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        await authApi.logout(token);
      } catch (error) {
        console.error("Logout error:", error);
      }
    }
    localStorage.clear();
    router.push("/");
  };
  return (
    <div className="min-h-screen bg-background">
      {}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-primary p-2 rounded-lg">
                <Building2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">BC Social Dashboard</h1>
                <p className="text-xs text-muted-foreground">
                  Panel de Administración
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="hidden md:flex">
                {user?.username || "Usuario"}
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                title="Cerrar sesión"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>
      {}
      <div className="border-b border-border/40 bg-card/30">
        <div className="container mx-auto px-4">
          <nav className="flex gap-6">
            <button
              onClick={() => setActiveTab("productos")}
              className={`flex items-center gap-2 px-4 py-4 border-b-2 transition-colors ${
                activeTab === "productos"
                  ? "border-primary text-primary font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Package className="h-5 w-5" />
              <span>Productos</span>
            </button>
            <button
              onClick={() => setActiveTab("onboarding")}
              className={`flex items-center gap-2 px-4 py-4 border-b-2 transition-colors ${
                activeTab === "onboarding"
                  ? "border-primary text-primary font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <UserPlus className="h-5 w-5" />
              <span>Onboarding</span>
            </button>
          </nav>
        </div>
      </div>
      {}
      <main className="container mx-auto px-4 py-8">
        {activeTab === "productos" ? <ProductosTab /> : <OnboardingTab />}
      </main>
    </div>
  );
}
function ProductosTab() {
  const [productos, setProductos] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
  });
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    loadProducts();
  }, []);
  const loadProducts = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    try {
      setLoading(true);
      const data = await productsApi.getAll(token);
      setProductos(data);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleCreate = () => {
    setEditingProduct(null);
    setFormData({ name: "", description: "", price: "", stock: "" });
    setDialogOpen(true);
  };
  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock.toString(),
    });
    setDialogOpen(true);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    setSubmitting(true);
    try {
      const data = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      };
      if (editingProduct) {
        await productsApi.update(editingProduct.id, data, token);
      } else {
        await productsApi.create(data, token);
      }
      setDialogOpen(false);
      loadProducts();
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message || "Error al guardar el producto");
      }
    } finally {
      setSubmitting(false);
    }
  };
  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este producto?")) return;
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    try {
      await productsApi.delete(id, token);
      loadProducts();
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message || "Error al eliminar el producto");
      }
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Gestión de Productos
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Administra productos financieros
          </p>
        </div>
        <Button className="gap-2 w-full sm:w-auto" onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          Nuevo Producto
        </Button>
      </div>
      {productos.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              No hay productos registrados
            </p>
            <Button className="mt-4" onClick={handleCreate}>
              Crear primer producto
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {productos.map((producto) => (
            <Card
              key={producto.id}
              className="hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="text-lg">{producto.name}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {producto.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Precio</p>
                      <p className="text-2xl font-bold text-primary">
                        ${producto.price.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Stock</p>
                      <p className="text-2xl font-bold">{producto.stock}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleEdit(producto)}
                    >
                      <Pencil className="h-3 w-3 mr-1" />
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="flex-1"
                      onClick={() => handleDelete(producto.id)}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Eliminar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      {}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Productos</CardDescription>
            <CardTitle className="text-3xl">{productos.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Precio Promedio</CardDescription>
            <CardTitle className="text-3xl text-primary">
              $
              {productos.length > 0
                ? Math.round(
                    productos.reduce(
                      (acc, p) => acc + (Number(p.price) || 0),
                      0
                    ) / productos.length
                  ).toLocaleString()
                : 0}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Producto Más Caro</CardDescription>
            <CardTitle className="text-3xl text-green-500">
              $
              {productos.length > 0
                ? Math.max(
                    ...productos.map((p) => Number(p.price) || 0)
                  ).toLocaleString()
                : 0}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
      {}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Editar Producto" : "Nuevo Producto"}
            </DialogTitle>
            <DialogDescription>
              {editingProduct
                ? "Modifica los datos del producto"
                : "Completa la información del nuevo producto"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Precio</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                type="number"
                min="0"
                value={formData.stock}
                onChange={(e) =>
                  setFormData({ ...formData, stock: e.target.value })
                }
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Guardando...
                  </>
                ) : (
                  "Guardar"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
function OnboardingTab() {
  const [solicitudes, setSolicitudes] = useState<Onboarding[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    document: "",
    email: "",
    initialAmount: "",
  });
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    loadOnboarding();
  }, []);
  const loadOnboarding = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    try {
      setLoading(true);
      const data = await onboardingApi.getAll(token);
      setSolicitudes(data);
    } catch (error) {
      console.error("Error loading onboarding:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleCreate = () => {
    setFormData({
      name: "",
      document: "",
      email: "",
      initialAmount: "",
    });
    setDialogOpen(true);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    setSubmitting(true);
    try {
      const data = {
        name: formData.name,
        document: formData.document,
        email: formData.email,
        initialAmount: parseFloat(formData.initialAmount),
      };
      await onboardingApi.create(data, token);
      setDialogOpen(false);
      loadOnboarding();
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message || "Error al crear la solicitud");
      }
    } finally {
      setSubmitting(false);
    }
  };
  const handleUpdateStatus = async (
    id: string,
    status: "REQUESTED" | "IN_PROGRESS" | "COMPLETED" | "REJECTED"
  ) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    try {
      await onboardingApi.updateStatus(id, { status }, token);
      loadOnboarding();
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message || "Error al actualizar el estado");
      }
    }
  };
  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar esta solicitud?")) return;
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    try {
      await onboardingApi.delete(id, token);
      loadOnboarding();
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message || "Error al eliminar la solicitud");
      }
    }
  };
  const getStatusColor = (estado: string) => {
    switch (estado) {
      case "COMPLETED":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "REQUESTED":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "IN_PROGRESS":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "REJECTED":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "";
    }
  };
  const getStatusIcon = (estado: string) => {
    switch (estado) {
      case "COMPLETED":
        return <CheckCircle className="h-4 w-4" />;
      case "REQUESTED":
        return <Clock className="h-4 w-4" />;
      case "IN_PROGRESS":
        return <Loader2 className="h-4 w-4" />;
      case "REJECTED":
        return <XCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };
  const getStatusLabel = (estado: string) => {
    switch (estado) {
      case "COMPLETED":
        return "Completado";
      case "REQUESTED":
        return "Solicitado";
      case "IN_PROGRESS":
        return "En Progreso";
      case "REJECTED":
        return "Rechazado";
      default:
        return estado;
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Solicitudes de Onboarding
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Gestiona nuevos clientes
          </p>
        </div>
        <Button className="gap-2 w-full sm:w-auto" onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          Nueva Solicitud
        </Button>
      </div>
      {solicitudes.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <UserPlus className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              No hay solicitudes registradas
            </p>
            <Button className="mt-4" onClick={handleCreate}>
              Crear primera solicitud
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {solicitudes.map((solicitud) => (
            <Card
              key={solicitud.id}
              className="hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4 flex-1">
                    <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                      <UserPlus className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg truncate">
                        {solicitud.name}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">
                        Doc: {solicitud.document}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:gap-4 mt-1">
                        <p className="text-xs text-muted-foreground truncate">
                          Email: {solicitud.email}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Monto: ${solicitud.initialAmount.toLocaleString()}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Creado:{" "}
                        {new Date(solicitud.createdAt).toLocaleDateString(
                          "es-ES"
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <Badge
                      className={`gap-1 ${getStatusColor(solicitud.status)}`}
                    >
                      {getStatusIcon(solicitud.status)}
                      {getStatusLabel(solicitud.status)}
                    </Badge>
                    <div className="flex gap-2 flex-wrap w-full sm:w-auto">
                      {solicitud.status === "REQUESTED" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-blue-500 border-blue-500/20 hover:bg-blue-500/10 flex-1 sm:flex-initial"
                            onClick={() =>
                              handleUpdateStatus(solicitud.id, "IN_PROGRESS")
                            }
                          >
                            <Loader2 className="h-3 w-3 sm:mr-1" />
                            <span className="hidden sm:inline">
                              En Progreso
                            </span>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-500 border-red-500/20 hover:bg-red-500/10 flex-1 sm:flex-initial"
                            onClick={() =>
                              handleUpdateStatus(solicitud.id, "REJECTED")
                            }
                          >
                            <XCircle className="h-3 w-3 sm:mr-1" />
                            <span className="hidden sm:inline">Rechazar</span>
                          </Button>
                        </>
                      )}
                      {solicitud.status === "IN_PROGRESS" && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-green-500 border-green-500/20 hover:bg-green-500/10 flex-1 sm:flex-initial"
                          onClick={() =>
                            handleUpdateStatus(solicitud.id, "COMPLETED")
                          }
                        >
                          <CheckCircle className="h-3 w-3 sm:mr-1" />
                          <span className="hidden sm:inline">Completar</span>
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(solicitud.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      {}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mt-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Solicitudes</CardDescription>
            <CardTitle className="text-3xl">{solicitudes.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Completadas</CardDescription>
            <CardTitle className="text-3xl text-green-500">
              {solicitudes.filter((s) => s.status === "COMPLETED").length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>En Progreso</CardDescription>
            <CardTitle className="text-3xl text-blue-500">
              {solicitudes.filter((s) => s.status === "IN_PROGRESS").length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Rechazadas</CardDescription>
            <CardTitle className="text-3xl text-red-500">
              {solicitudes.filter((s) => s.status === "REJECTED").length}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
      {}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nueva Solicitud de Onboarding</DialogTitle>
            <DialogDescription>
              Completa la información del cliente
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Solo letras y espacios"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="document">Documento</Label>
              <Input
                id="document"
                value={formData.document}
                onChange={(e) =>
                  setFormData({ ...formData, document: e.target.value })
                }
                placeholder="Letras, números y guiones"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="initialAmount">Monto Inicial (COP)</Label>
              <Input
                id="initialAmount"
                type="number"
                step="0.01"
                min="50000"
                max="1000000000"
                value={formData.initialAmount}
                onChange={(e) =>
                  setFormData({ ...formData, initialAmount: e.target.value })
                }
                placeholder="Mínimo $50,000"
                required
              />
              <p className="text-xs text-muted-foreground">
                Rango: $50,000 - $1,000,000,000 COP
              </p>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creando...
                  </>
                ) : (
                  "Crear Solicitud"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
