import { NextResponse, type NextRequest } from "next/server";

/**
 * Acesso restrito à apresentação privada.
 * Se DEMO_PASSWORD estiver definida na Vercel, o site pede usuário "joana" e essa senha.
 * Remova a variável após a aprovação da cliente para liberar o acesso público.
 */
export function middleware(req: NextRequest) {
  const password = process.env.DEMO_PASSWORD;
  if (!password) return NextResponse.next();

  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Basic ")) {
    const [user, pass] = atob(auth.slice(6)).split(":");
    if (user === "joana" && pass === password) return NextResponse.next();
  }
  return new NextResponse("Acesso restrito à apresentação privada.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Apresentacao privada", charset="UTF-8"' },
  });
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
