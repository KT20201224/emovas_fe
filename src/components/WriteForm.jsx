import { useState } from 'react';

export default function WriteForm({ onSubmit, isLoading }) {
  const [text, setText] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text);
      setText('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="오늘 있었던 일을 적어주세요..."
          className="w-full h-24 bg-transparent text-white placeholder-slate-500 resize-none focus:outline-none"
          disabled={isLoading}
        />
        
        <div className="flex justify-end mt-2">
          <button
            type="submit"
            disabled={!text.trim() || isLoading}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg transition-colors"
          >
            {isLoading ? '분석 중...' : '공유하기'}
          </button>
        </div>
      </div>
    </form>
  );
}
