export default function DatePicker({ dates, selectedDate, onSelect }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
    });
  };
  
  const isToday = (dateStr) => {
    const today = new Date().toISOString().split('T')[0];
    return dateStr === today;
  };
  
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {dates.map((item) => (
        <button
          key={item.date}
          onClick={() => onSelect(item.date)}
          className={`flex-shrink-0 px-4 py-2 rounded-lg transition-colors ${
            selectedDate === item.date
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <span className="block text-sm font-medium">
            {isToday(item.date) ? '오늘' : formatDate(item.date)}
          </span>
          <span className="block text-xs opacity-70">{item.count}개</span>
        </button>
      ))}
      
      {dates.length === 0 && (
        <p className="text-slate-600 text-sm">아직 기록이 없어요</p>
      )}
    </div>
  );
}
