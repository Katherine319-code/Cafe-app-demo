import { FormEvent, useState } from 'react';
import type { PedidoLocalPayload } from '../../../shared/types';
import { Boton } from '../ui/Boton';
import { SelectorMesa } from './SelectorMesa';
import './Formulario.css';

export type DatosLocal = Omit<PedidoLocalPayload, 'tipo' | 'items'>;

interface FormularioLocalProps {
  enviando: boolean;
  error: string;
  onEnviar: (datos: DatosLocal) => void;
}

export function FormularioLocal({ enviando, error, onEnviar }: FormularioLocalProps) {
  const [mesa, setMesa] = useState<number | null>(null);

  const manejarEnvio = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mesa === null) return;
    const datos = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    onEnviar({ nombre: datos.nombre, mesa, notas: datos.notas ?? '' });
  };

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <h2>Tu mesa</h2>

      <SelectorMesa valor={mesa} onCambiar={setMesa} />

      <label className="campo">
        Tu nombre
        <input name="nombre" autoComplete="name" required minLength={2} />
      </label>

      <label className="campo">
        Notas para la cocina (opcional)
        <textarea name="notas" rows={3} placeholder="Sin azúcar, empanada bien caliente…" />
      </label>

      <Boton type="submit" variante="principal" grande disabled={enviando || mesa === null}>
        {enviando ? 'Enviando…' : mesa === null ? 'Elige tu mesa' : `Pedir para la mesa ${mesa}`}
      </Boton>
      <p className="formulario__error" role="alert">
        {error}
      </p>
    </form>
  );
}
