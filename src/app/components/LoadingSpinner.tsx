export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#1e293b] to-[#334155]">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-[#7cb342]/30 border-t-[#7cb342] rounded-full animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-8 h-8 border-4 border-[#6b46c1]/30 border-t-[#6b46c1] rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}
