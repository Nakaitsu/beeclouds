"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Plus, Save } from "lucide-react";
import { ObjectItem } from "@/lib/api";

const objectSchema = z.object({
  description: z.string().min(3, "Descrição deve ter ao menos 3 caracteres"),
  quantity: z.coerce.number().int().min(1, "Quantidade deve ser pelo menos 1"),
  originDescription: z.string().min(5, "Descrição da origem deve ter ao menos 5 caracteres"),
});

type ObjectFormData = z.infer<typeof objectSchema>;

interface ObjectFormProps {
  onSuccess: () => void;
  editingObject?: ObjectItem | null;
  onCancelEdit?: () => void;
}

export function ObjectForm({ onSuccess, editingObject, onCancelEdit }: ObjectFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const isEditing = !!editingObject;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ObjectFormData>({
    resolver: zodResolver(objectSchema),
    values: editingObject
      ? {
          description: editingObject.description,
          quantity: editingObject.quantity,
          originDescription: editingObject.originDescription,
        }
      : undefined,
    defaultValues: { description: "", quantity: 1, originDescription: "" },
  });

  const onSubmit = async (data: ObjectFormData) => {
    setIsLoading(true);
    try {
      const url = isEditing
        ? `/beeclouds/api/objects/${editingObject.id}`
        : "/beeclouds/api/objects";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erro ao salvar objeto");
      }

      toast({
        title: isEditing ? "Objeto atualizado!" : "Objeto cadastrado!",
        description: isEditing
          ? "As informações foram atualizadas com sucesso."
          : "O objeto foi cadastrado com sucesso.",
        variant: "success" as any,
      });

      if (!isEditing) reset();
      onSuccess();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao salvar",
        description: error.message || "Ocorreu um erro inesperado.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Save className="h-5 w-5" />
              Editar Objeto
            </>
          ) : (
            <>
              <Plus className="h-5 w-5" />
              Cadastrar Objeto
            </>
          )}
        </CardTitle>
        <CardDescription>
          {isEditing
            ? "Altere os dados do objeto selecionado."
            : "Preencha os dados do objeto encontrado."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Descrição do objeto *</Label>
            <Input
              id="description"
              placeholder="Ex: Carteira de couro marrom com documentos"
              {...register("description")}
              disabled={isLoading}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantidade *</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              placeholder="1"
              {...register("quantity")}
              disabled={isLoading}
              className="max-w-[140px]"
            />
            {errors.quantity && (
              <p className="text-sm text-destructive">{errors.quantity.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="originDescription">Descrição da origem *</Label>
            <Textarea
              id="originDescription"
              placeholder="Ex: Encontrado no banco traseiro do ônibus linha 302, próximo à janela do lado esquerdo"
              {...register("originDescription")}
              disabled={isLoading}
              rows={3}
            />
            {errors.originDescription && (
              <p className="text-sm text-destructive">{errors.originDescription.message}</p>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" disabled={isLoading} className="flex-1 sm:flex-none">
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  {isEditing ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {isEditing ? "Salvar alterações" : "Cadastrar objeto"}
                </>
              )}
            </Button>
            {isEditing && onCancelEdit && (
              <Button type="button" variant="outline" onClick={onCancelEdit} disabled={isLoading}>
                Cancelar
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
