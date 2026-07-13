const WHATSAPP = "51965851611";

type Metodo = {
  nombre: string;
  emoji: string;
  color: string;
  imagen: string;
};

const metodos: Metodo[] = [
  {
    nombre: "Banco de la Nación",
    emoji: "🏦",
    color: "#3a7d44",
    imagen: "/banco-nacion.jpeg",
  },
  {
    nombre: "Yape",
    emoji: "🟣",
    color: "#7b2ff2",
    imagen: "/yape.jpeg",
  },
  {
    nombre: "Plin",
    emoji: "🔷",
    color: "#00a0dc",
    imagen: "/plin.jpeg",
  },
];

export default function PagoQR() {
  return (
    <div className="pago-qr">
      <div className="pago-qr-grid">
        {metodos.map((m) => (
          <a
            key={m.nombre}
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              `[${m.nombre}] ¡Hola! Quiero confirmar mi pago para el BTS Cake Fest del 26 de Julio. Les envío mi comprobante.`
            )}`}
            target="_blank"
            rel="noopener"
            className="pago-qr-card"
            style={{ borderColor: m.color }}
          >
            <div className="pago-qr-titulo">
              <span className="pago-qr-emoji">{m.emoji}</span>
              <span style={{ color: m.color }}>{m.nombre}</span>
            </div>
            <img src={m.imagen} alt={`QR de pago ${m.nombre}`} className="pago-qr-img" />
            <span className="pago-qr-toca">Toca para confirmar</span>
          </a>
        ))}
      </div>

      <div className="pago-qr-mensaje">
        <div className="pago-qr-mensaje-texto">
          <p>
            <b>Escanea el QR</b> de tu preferencia, realiza el pago y envíanos el
            comprobante por WhatsApp al <b>965 851 611</b>.
          </p>
          <p>
            Una vez confirmado el pago, te enviaremos tu código de reserva para el
            evento del <b>26 de julio en Morona 320, Iquitos</b>.
          </p>
        </div>
        <a
          href={`https://wa.me/${WHATSAPP}`}
          target="_blank"
          rel="noopener"
          className="pago-qr-whatsapp"
        >
          <span>Escribir por WhatsApp</span>
          <span className="pago-qr-whatsapp-num">965 851 611</span>
        </a>
      </div>
    </div>
  );
}