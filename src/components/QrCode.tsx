import { useEffect, useState } from "react";
import QRCode from "qrcode";

type Props = {
  ruta: string;
  size?: number;
  alt?: string;
};

export default function QrCode({ ruta = "/fotos", size = 220, alt = "Código QR" }: Props) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;
    const urlCompleta = window.location.origin + ruta;
    QRCode.toDataURL(urlCompleta, {
      width: size,
      margin: 1,
      color: { dark: "#0a0810", light: "#fff7e8" },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (!cancelado) setDataUrl(url);
      })
      .catch(() => {
        if (!cancelado) setDataUrl(null);
      });
    return () => {
      cancelado = true;
    };
  }, [ruta, size]);

  return (
    <figure className="qr-card">
      {dataUrl ? (
        <img src={dataUrl} alt={alt} className="qr-img" />
      ) : (
        <span className="qr-loader">Generando QR…</span>
      )}
      <figcaption className="qr-caption">Escanea y sube tu foto</figcaption>
    </figure>
  );
}