"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Pencil, Trash2, MapPin, Package, RefreshCw, Inbox } from "lucide-react";
import { ObjectItem } from "@/lib/api";

interface ObjectListProps {
  objects: ObjectItem[];
  isLoading: boolean;
  onEdit: (object: ObjectItem) => void;
  onRefresh: () => void;
}

export function ObjectList({ objects, isLoading, onEdit, onRefresh }: ObjectListProps) {
  const { toast } = useToast();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number, description: string) => {
    if (!confirm(`Tem certeza que deseja remover "${description}"?`)) return;

    setDeletingId(id);
    try {
      const response = await fetch(`/beeclouds/api/objects/${id}`, { method: "DELETE" });

      if (!response.ok) {
        throw new Error("Erro ao remover objeto");
      }

      toast({
        title: "Objeto removido",
        description: `"${description}" foi removido com sucesso.`,
      });
      onRefresh();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro ao remover",
        description: "Não foi possível remover o objeto.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateStr));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Objetos Cadastrados
          </CardTitle>
          <CardDescription className="mt-1">
            {objects.length} {objects.length === 1 ? "objeto encontrado" : "objetos encontrados"}
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={onRefresh} disabled={isLoading} className="gap-1.5">
          <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          Atualizar
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : objects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400">
            <Inbox className="h-12 w-12 mb-3" />
            <p className="text-sm font-medium">Nenhum objeto cadastrado</p>
            <p className="text-xs mt-1">Cadastre o primeiro objeto usando o formulário acima.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {objects.map((obj) => (
              <div
                key={obj.id}
                className="flex flex-col sm:flex-row sm:items-start gap-3 p-4 rounded-lg border bg-slate-50/50 hover:bg-slate-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium text-slate-900 truncate">{obj.description}</h3>
                    <Badge variant="secondary" className="shrink-0">
                      Qtd: {obj.quantity}
                    </Badge>
                  </div>
                  <div className="flex items-start gap-1.5 mt-1.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-slate-500 line-clamp-2">{obj.originDescription}</p>
                  </div>
                  {obj.createdAt && (
                    <p className="text-xs text-slate-400 mt-1.5">
                      Cadastrado em: {formatDate(obj.createdAt)}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(obj)}
                    className="gap-1.5"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(obj.id!, obj.description)}
                    disabled={deletingId === obj.id}
                    className="gap-1.5 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    {deletingId === obj.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                    Remover
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
