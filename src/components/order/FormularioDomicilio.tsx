import { FormEvent } from 'react';
import type { PedidoDomicilioPayload } from '../../../shared/types';
import { Boton } from '../ui/Boton';
import './Formulario.css';

export type DatosDomicilio = Omit<PedidoDomicilioPayload, 'tipo' | 'items'>;

interface FormularioDomicilioProps {
  enviando: boolean;
  error: string;
  onEnviar: (datos: DatosDomicilio) => void;
}

export function FormularioDomicilio({ enviando, error, onEnviar }: FormularioDomicilioProps) {
  const manejarEnvio = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    onEnviar({
      nombre: datos.nombre,
      email: datos.email,
      telefono: datos.telefono,
      direccion: datos.direccion,
      notas: datos.notas ?? '',
    });
  };

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <h2>Datos de entrega</h2>

      <label className="campo">
        Nombre
        <input name="nombre" autoComplete="name" required minLength={3} />
      </label>

      <label className="campo">
        Correo
        <input name="email" type="email" autoComplete="email" required />
      </label>

      <label className="campo">
        Teléfono
        <input
          name="telefono"
          type="tel"
          autoComplete="tel"
          required
          pattern="[0-9+ ]{7,15}"
          title="Entre 7 y 15 dígitos"
        />
      </label>

      <label className="campo">
        Dirección
        <input name="direccion" autoComplete="street-address" required minLength={5} />
      </label>

      <label className="campo">
        Indicaciones (opcional)
        <textarea name="notas" rows={3} placeholder="Barrio, apartamento, sin azúcar…" />
      </label>

      <Boton type="submit" variante="principal" grande disabled={enviando}>
        {enviando ? 'Enviando…' : 'Enviar pedido'}
      </Boton>
      <p className="formulario__error" role="alert">
        {error}
      </p>
    </form>
  );
}
