import { NextResponse } from "next/server";

// Endpoint de ejemplo para el formulario de contacto.
// Reemplaza esta lógica por tu integración real:
// - Enviar un correo (Resend, SendGrid, Nodemailer)
// - Guardar el lead en una hoja de cálculo o CRM
// - Notificar por WhatsApp/Slack
export async function POST(request: Request) {
  try {
    const data = await request.json();

    const { name, ruc, phone, email } = data ?? {};

    if (!name || !ruc || !phone || !email) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios." },
        { status: 400 }
      );
    }

    // TODO: reemplazar con tu lógica de envío real.
    console.log("Nuevo lead LS Dynamics:", { name, ruc, phone, email });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: "No se pudo procesar la solicitud." },
      { status: 500 }
    );
  }
}
