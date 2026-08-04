import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { objectsApi } from "@/lib/api";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const response = await objectsApi.getAll();
    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Erro ao buscar objetos:", error);
    return NextResponse.json(
      { error: "Erro ao buscar objetos" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const { description, quantity, originDescription } = body;

    if (!description || !quantity || !originDescription) {
      return NextResponse.json(
        { error: "Campos obrigatórios: descrição, quantidade e descrição da origem" },
        { status: 400 }
      );
    }

    if (quantity < 1) {
      return NextResponse.json(
        { error: "Quantidade deve ser maior que zero" },
        { status: 400 }
      );
    }

    const response = await objectsApi.create({
      description,
      quantity: Number(quantity),
      originDescription,
    });

    return NextResponse.json(response.data, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar objeto:", error);
    return NextResponse.json(
      { error: "Erro ao criar objeto" },
      { status: 500 }
    );
  }
}
