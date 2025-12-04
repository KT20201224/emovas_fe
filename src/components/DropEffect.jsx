import { useEffect, useState } from 'react';
import { EMOTIONS } from '../constants/emotions';

export default function DropEffect({ emotion, x, y, size, isNew = false }) {
  const [scale, setScale] = useState(isNew ? 0 : 1);
  const [opacity, setOpacity] = useState(isNew ? 0 : 0.6);
  
  const color = EMOTIONS[emotion]?.color || '#888888';
  
  useEffect(() => {
    if (isNew) {
      // 물감이 떨어지는 애니메이션
      const timer1 = setTimeout(() => {
        setScale(1);
        setOpacity(0.6);
      }, 50);
      
      return () => clearTimeout(timer1);
    }
  }, [isNew]);
  
  return (
    <div
      className="absolute pointer-events-none transition-all duration-1000 ease-out"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
      }}
    >
      {/* 메인 물감 방울 */}
      <div
        className="rounded-full blur-sm"
        style={{
          width: size,
          height: size,
          background: `radial-gradient(circle at 30% 30%, ${color}dd, ${color}88, ${color}44)`,
          boxShadow: `0 0 ${size * 0.5}px ${color}66`,
        }}
      />
      
      {/* 번지는 효과 */}
      <div
        className="absolute rounded-full blur-md -z-10"
        style={{
          width: size * 1.5,
          height: size * 1.5,
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${color}33, transparent)`,
        }}
      />
    </div>
  );
}
