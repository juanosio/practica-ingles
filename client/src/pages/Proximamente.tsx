export default function Proximamente({ titulo, fase }: { titulo: string; fase: number }) {
  return (
    <div className="grid h-full place-items-center">
      <div className="text-center">
        <h1 className="text-xl font-semibold">{titulo}</h1>
        <p className="mt-2 text-sm text-muted">Se construye en la fase {fase}.</p>
      </div>
    </div>
  );
}
