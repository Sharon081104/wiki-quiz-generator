import React from 'react';

export default function HistoryTable({ history, onViewDetails }) {
  if (!history || history.length === 0) {
    return (
      <div className="p-10 text-center text-slate-400 font-medium">
        <p className="text-4xl mb-4">📭</p>
        No history found yet. Generate a quiz to see it here!
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="p-5 text-sm font-black text-slate-500 uppercase tracking-wider">Title & URL</th>
            <th className="p-5 text-sm font-black text-slate-500 uppercase tracking-wider">Questions</th>
            <th className="p-5 text-sm font-black text-slate-500 uppercase tracking-wider">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {history.map((item) => (
            <tr key={item.id} className="hover:bg-indigo-50/30 transition-colors group">
              <td className="p-5">
                <div className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </div>
                <div className="text-xs text-slate-400 truncate max-w-xs">{item.url}</div>
              </td>
              <td className="p-5">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                  {item.quiz_data?.length || 0} Qs
                </span>
              </td>
              <td className="p-5">
                <button 
                  onClick={() => onViewDetails(item)}
                  className="bg-white border-2 border-indigo-100 text-indigo-600 px-4 py-2 rounded-xl text-sm font-black hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}