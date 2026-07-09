import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "bts-cake-fest-fotos";

type Foto = {
  id: string;
  nombre: string;
  dataUrl: string;
  fecha: string;
};

function cargarFotos(): Foto[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr;
  } catch {
    return [];
  }
}

function guardarFotos(fotos: Foto[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fotos));
  } catch {
    // almacenamiento lleno o no disponible
  }
}

function fechaCorta() {
  try {
    return new Date().toLocaleString("es-PE", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function FotoWall() {
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [nombre, setNombre] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [archivo, setArchivo] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFotos(cargarFotos());
  }, []);

  function onSeleccion(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setArchivo(null);
      setPreview(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("El archivo debe ser una imagen.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError("La imagen pesa más de 4MB. Elige una más ligera.");
      return;
    }
    setArchivo(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  function subir(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!archivo || !preview) {
      setError("Primero elige una foto.");
      return;
    }
    const nueva: Foto = {
      id: "f" + Date.now() + Math.random().toString(16).slice(2, 6),
      nombre: nombre.trim() || "ARMY anónimo",
      dataUrl: preview,
      fecha: fechaCorta(),
    };
    const actualizadas = [nueva, ...fotos];
    setFotos(actualizadas);
    guardarFotos(actualizadas);
    setNombre("");
    setArchivo(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  function eliminar(id: string) {
    const restantes = fotos.filter((f) => f.id !== id);
    setFotos(restantes);
    guardarFotos(restantes);
  }

  return (
    <div className="fotos-app">
      <form className="foto-form" onSubmit={subir}>
        <label className="foto-drop">
          <span>Elige tu foto</span>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={onSeleccion}
          />
          {preview && (
            <img src={preview} alt="Vista previa" className="foto-preview" />
          )}
        </label>
        <label className="foto-field">
          <span>Tu nombre (opcional)</span>
          <input
            type="text"
            value={nombre}
            placeholder="¿Cómo te llamamos?"
            onChange={(e) => setNombre(e.target.value)}
            maxLength={40}
          />
        </label>
        {error && <p className="foto-error">{error}</p>}
        <button type="submit" className="hero-btn hero-btn-primary">
          Subir a la galería
        </button>
        <p className="foto-aviso">
          Tus fotos se guardan en este dispositivo. Si quieres que todas las personas
          las vean, comparte la sección con un backend o servicio externo (puedes
          cambiarlo luego).
        </p>
      </form>

      <div className="foto-galeria">
        <h3 className="foto-galeria-titulo">Galería ARMY</h3>
        {fotos.length === 0 ? (
          <p className="foto-vacio">
            Aún no hay fotos. ¡Sé la primera persona en subir la suya!
          </p>
        ) : (
          <ul className="foto-grid">
            {fotos.map((f) => (
              <li key={f.id} className="foto-card">
                <img src={f.dataUrl} alt={"Foto de " + f.nombre} />
                <div className="foto-meta">
                  <span className="foto-nombre">{f.nombre}</span>
                  <span className="foto-fecha">{f.fecha}</span>
                </div>
                <button
                  type="button"
                  className="foto-borrar"
                  onClick={() => eliminar(f.id)}
                  aria-label="Eliminar foto"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}