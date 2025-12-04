import DropEffect from './DropEffect';

export default function Canvas({ drops, newDropId }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-900 rounded-2xl">
      {/* 배경 그라데이션 */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      
      {/* 물감 방울들 */}
      {drops.map((drop) => (
        <DropEffect
          key={drop.id}
          emotion={drop.emotion}
          x={drop.x}
          y={drop.y}
          size={drop.size}
          isNew={drop.id === newDropId}
        />
      ))}
      
      {/* 캔버스가 비어있을 때 */}
      {drops.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-slate-600">
          <p>아직 오늘의 감정이 없어요</p>
        </div>
      )}
    </div>
  );
}
