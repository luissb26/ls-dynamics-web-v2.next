"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type FormState = {
  name: string;
  ruc: string;
  phone: string;
  email: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "loading" | "success" | "error";

const initialState: FormState = { name: "", ruc: "", phone: "", email: "" };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Ingresa tu nombre completo.";
  }

  if (!/^\d{11}$/.test(values.ruc)) {
    errors.ruc = "El RUC debe tener 11 dígitos.";
  }

  if (!/^\d{9}$/.test(values.phone)) {
    errors.phone = "El celular debe tener 9 dígitos.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Ingresa un correo válido.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleChange =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    try {
      // Reemplaza esta URL por tu endpoint real (Netlify Forms, API propia, etc.)
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("success");
      setValues(initialState);
    } catch {
      setStatus("error");
    }
  };

  return (
    <Card className="glow-border p-6 md:p-8">
      <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
        <span>// Cuéntanos tu caso</span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <Label htmlFor="name">Nombre completo</Label>
          <Input
            id="name"
            placeholder="Ej. María Fernández"
            value={values.name}
            onChange={handleChange("name")}
            error={errors.name}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="ruc">RUC de tu empresa</Label>
            <Input
              id="ruc"
              inputMode="numeric"
              maxLength={11}
              placeholder="11 dígitos"
              value={values.ruc}
              onChange={handleChange("ruc")}
              error={errors.ruc}
            />
          </div>
          <div>
            <Label htmlFor="phone">Celular</Label>
            <Input
              id="phone"
              inputMode="numeric"
              maxLength={9}
              placeholder="9 dígitos"
              value={values.phone}
              onChange={handleChange("phone")}
              error={errors.phone}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="email">Correo</Label>
          <Input
            id="email"
            type="email"
            placeholder="tucorreo@empresa.com"
            value={values.email}
            onChange={handleChange("email")}
            error={errors.email}
          />
        </div>

        <Button type="submit" className="w-full" disabled={status === "loading"}>
          {status === "loading" ? "Enviando..." : "Enviar"}
        </Button>

        <p className="text-center text-xs text-faint font-body">
          Tus datos solo se usan para contactarte. Cero spam.
        </p>

        {status === "success" && (
          <p className="text-center text-sm font-mono text-signal">
            ¡Listo, recibimos tus datos! Te contactaremos pronto desde LS Dynamics.
          </p>
        )}
        {status === "error" && (
          <p className="text-center text-sm font-mono text-result">
            Algo falló al enviar. Escríbenos directo a lsaavedra@innova-ls.com
          </p>
        )}
      </form>
    </Card>
  );
}
