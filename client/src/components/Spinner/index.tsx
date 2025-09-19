export default function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 h-64">
      <div className="w-14 h-14 rounded-full border-4 border-slate-600 border-t-cyan-400 animate-spin" />
      <div className="text-slate-300">Choosing...</div>
    </div>
  );
}
