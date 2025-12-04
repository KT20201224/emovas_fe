import { useState, useEffect, useCallback } from 'react';
import Canvas from './components/Canvas';
import WriteForm from './components/WriteForm';
import DatePicker from './components/DatePicker';
import { createEntry, getCanvas, getAvailableDates } from './api';
import { EMOTIONS } from './constants/emotions';
import useWebSocket from './hooks/useWebSocket';

export default function App() {
  const [drops, setDrops] = useState([]);
  const [dates, setDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [newDropId, setNewDropId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const today = new Date().toISOString().split('T')[0];
  
  // WebSocket 메시지 핸들러
  const handleWebSocketMessage = useCallback((message) => {
    if (message.type === 'new_drop') {
      const drop = message.data;
      
      // 오늘 캔버스를 보고 있을 때만 추가
      if (selectedDate === drop.date) {
        setDrops((prev) => {
          // 이미 있는 drop인지 확인 (본인이 추가한 경우)
          if (prev.some((d) => d.id === drop.id)) {
            return prev;
          }
          return [...prev, drop];
        });
        
        setNewDropId(drop.id);
        setTimeout(() => setNewDropId(null), 1500);
      }
      
      // 날짜 목록 갱신
      loadDates();
    }
  }, [selectedDate]);
  
  // WebSocket 연결
  useWebSocket(handleWebSocketMessage);
  
  // 초기 데이터 로드
  useEffect(() => {
    loadDates();
  }, []);
  
  // 날짜 변경시 캔버스 로드
  useEffect(() => {
    if (selectedDate) {
      loadCanvas(selectedDate);
    }
  }, [selectedDate]);
  
  const loadDates = async () => {
    try {
      const data = await getAvailableDates();
      setDates(data);
      
      // 오늘 날짜가 있으면 선택, 없으면 첫번째 날짜
      const hasToday = data.some((d) => d.date === today);
      if (hasToday) {
        setSelectedDate(today);
      } else if (data.length > 0) {
        setSelectedDate(data[0].date);
      } else {
        setSelectedDate(today);
      }
    } catch (err) {
      console.error('Failed to load dates:', err);
      setSelectedDate(today);
    }
  };
  
  const loadCanvas = async (date) => {
    try {
      const data = await getCanvas(date);
      setDrops(data.drops);
    } catch (err) {
      console.error('Failed to load canvas:', err);
      setDrops([]);
    }
  };
  
  const handleSubmit = async (text) => {
    setIsLoading(true);
    try {
      const entry = await createEntry(text);
      
      // 새 물감 추가
      const newDrop = {
        id: entry.id,
        emotion: entry.emotion,
        x: entry.x,
        y: entry.y,
        size: entry.size,
      };
      
      setDrops((prev) => [...prev, newDrop]);
      setNewDropId(entry.id);
      
      // 날짜 목록 갱신
      loadDates();
      
      // 애니메이션 후 newDropId 초기화
      setTimeout(() => setNewDropId(null), 1500);
    } catch (err) {
      console.error('Failed to create entry:', err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const isViewingToday = selectedDate === today;
  
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* 헤더 */}
        <header className="text-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            Emovas
          </h1>
          <p className="text-slate-500 mt-1">오늘 하루의 감정을 색으로</p>
        </header>
        
        {/* 날짜 선택 */}
        <DatePicker
          dates={dates}
          selectedDate={selectedDate}
          onSelect={setSelectedDate}
        />
        
        {/* 캔버스 */}
        <div className="aspect-video">
          <Canvas drops={drops} newDropId={newDropId} />
        </div>
        
        {/* 감정 범례 */}
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.entries(EMOTIONS).map(([key, { label, color }]) => (
            <div key={key} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-slate-400 text-sm">{label}</span>
            </div>
          ))}
        </div>
        
        {/* 글 작성 (오늘만 가능) */}
        {isViewingToday && (
          <WriteForm onSubmit={handleSubmit} isLoading={isLoading} />
        )}
        
        {!isViewingToday && (
          <p className="text-center text-slate-600">
            과거 캔버스는 감상만 가능해요
          </p>
        )}
      </div>
    </div>
  );
}
