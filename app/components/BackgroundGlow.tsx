export default function BackgroundGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_28%_at_50%_0%,rgba(220,38,38,0.035),transparent_100%)]"
    />
  );
}
