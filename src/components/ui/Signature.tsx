export function Signature({ className = "", as: Tag = "span" }: { className?: string; as?: "span" | "div" }) {
  return (
    <Tag className={`sig ${className}`}>
      <b>Joana Verenuci</b>
      <small>Estética Avançada</small>
    </Tag>
  );
}
