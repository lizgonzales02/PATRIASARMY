type SceneImageProps = {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
};

export default function SceneImage({
  src,
  alt,
  className = "",
  loading = "lazy",
}: SceneImageProps) {
  return <img className={className} src={src} alt={alt} loading={loading} />;
}
