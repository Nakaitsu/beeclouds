"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ObjectForm } from "@/components/ObjectForm";
import { ObjectList } from "@/components/ObjectList";
import { ObjectItem } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const [objects, setObjects] = useState<ObjectItem[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [editingObject, setEditingObject] = useState<ObjectItem | null>(null);

  const fetchObjects = useCallback(async () => {
    setIsLoadingList(true);
    try {
      const response = await fetch("/beeclouds/api/objects");
      if (!response.ok) {
        if (response.status === 401) {
          router.push("/login");
          return;
        }
        throw new Error("Erro ao carregar objetos");
      }
      const data = await response.json();
      setObjects(data);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro ao carregar",
        description: "Não foi possível carregar a lista de objetos.",
      });
    } finally {
      setIsLoadingList(false);
    }
  }, [router, toast]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchObjects();
    }
  }, [status, fetchObjects, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Gestão de Objetos</h2>
          <p className="text-slate-500 mt-1">
            Cadastre e gerencie objetos encontrados com suas informações de origem.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[420px_1fr] items-start">
          <div className="lg:sticky lg:top-24">
            <ObjectForm
              onSuccess={fetchObjects}
              editingObject={editingObject}
              onCancelEdit={() => setEditingObject(null)}
            />
          </div>

          <div>
            <ObjectList
              objects={objects}
              isLoading={isLoadingList}
              onEdit={(obj) => {
                setEditingObject(obj);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onRefresh={fetchObjects}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
