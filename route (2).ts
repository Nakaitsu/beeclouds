import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { objectsApi } from "@/lib/api";

interface Params {
  params: { id: string };
}

export async function GET(request: NextRequest, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const response = await objectsApi.getById(id);
    return NextResponse.json(response.data);
  } catch (error: any) {
    if (error?.response?.status === 404) {
      return NextResponse.json({ error: "Objeto não encontrado" }, { status: 404 });
    }
    return NextResponse.json({ error: "Erro ao buscar objeto" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const body = await request.json();
    const { description, quantity, originDescription } = body;

    if (!description || !quantity || !originDescription) {
      return NextResponse.json(
        { error: "Campos obrigatórios: descrição, quantidade e descrição da origem" },
        { status: 400 }
      );
    }

    const response = await objectsApi.update(id, {
      description,
      quantity: Number(quantity),
      originDescription,
    });

    return NextResponse.json(response.data);
  } catch (error: any) {
    if (error?.response?.status === 404) {
      return NextResponse.json({ error: "Objeto não encontrado" }, { status: 404 });
    }
    return NextResponse.json({ error: "Erro ao atualizar objeto" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    await objectsApi.delete(id);
    return NextResponse.json({ message: "Objeto removido com sucesso" });
  } catch (error: any) {
    if (error?.response?.status === 404) {
      return NextResponse.json({ error: "Objeto não encontrado" }, { status: 404 });
    }
    return NextResponse.json({ error: "Erro ao remover objeto" }, { status: 500 });
  }
}
