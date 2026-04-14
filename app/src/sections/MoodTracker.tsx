import { useState, useEffect } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Home,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { moodTypes } from '@/data/scales';
import type { DailyMood } from '@/types';

interface MoodTrackerProps {
  moodHistory: DailyMood[];
  onAddMood: (mood: DailyMood) => void;
  streakDays: number;
  onPageChange?: (page: string) => void;
}

export function MoodTracker({ moodHistory, onAddMood, streakDays, onPageChange }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showSuccess, setShowSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const todayMood = moodHistory.find((m) => m.date === today);

  useEffect(() => {
    if (todayMood) {
      setSelectedMood(todayMood.mood);
      setNote(todayMood.note || '');
    }
  }, [todayMood]);

  const handleSubmit = () => {
    if (!selectedMood) return;

    const moodConfig = moodTypes.find((m) => m.value === selectedMood);
    if (!moodConfig) return;

    const mood: DailyMood = {
      id: Date.now().toString(),
      date: today,
      mood: selectedMood,
      emoji: moodConfig.emoji,
      color: moodConfig.color,
      note: note.trim() || undefined,
      timestamp: Date.now(),
    };

    onAddMood(mood);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  // 生成日历数据
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: (number | null)[] = [];
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getMoodForDate = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(
      currentMonth.getMonth() + 1
    ).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return moodHistory.find((m) => m.date === dateStr);
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  // 计算本周心情趋势
  const getWeeklyTrend = () => {
    const last7Days = moodHistory.slice(0, 7);
    if (last7Days.length < 2) return null;

    const scores = last7Days.map((m) => {
      const index = moodTypes.findIndex((t) => t.value === m.mood);
      return index;
    });

    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    const prevAvg =
      moodHistory.slice(7, 14).reduce((sum, m) => {
        const index = moodTypes.findIndex((t) => t.value === m.mood);
        return sum + index;
      }, 0) / Math.min(moodHistory.slice(7, 14).length, 1) || avg;

    if (avg < prevAvg) return 'up';
    if (avg > prevAvg) return 'down';
    return 'same';
  };

  const weeklyTrend = getWeeklyTrend();

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 返回导航 */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onPageChange?.('home')}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm text-gray-600 hover:text-rose-500 hover:shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            <span>返回首页</span>
          </button>
        </div>

        {/* 标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">心情日记</h1>
          <p className="text-gray-600">记录每天的心情，了解自己的情绪变化</p>
        </div>

        {/* 连续记录提示 */}
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                <Sparkles className="w-7 h-7" />
              </div>
              <div>
                <p className="text-3xl font-bold">{streakDays}</p>
                <p className="text-white/80">连续记录天数</p>
              </div>
            </div>
            {weeklyTrend && (
              <div className="text-right">
                <p className="text-sm text-white/80 mb-1">本周趋势</p>
                <div className="flex items-center gap-1">
                  {weeklyTrend === 'up' && (
                    <>
                      <TrendingUp className="w-5 h-5" />
                      <span>上升</span>
                    </>
                  )}
                  {weeklyTrend === 'down' && (
                    <>
                      <TrendingDown className="w-5 h-5" />
                      <span>下降</span>
                    </>
                  )}
                  {weeklyTrend === 'same' && (
                    <>
                      <Minus className="w-5 h-5" />
                      <span>平稳</span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 今日心情记录 */}
        <div className="bg-white rounded-2xl shadow-lg shadow-rose-100/50 p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-rose-500" />
            今天的心情
          </h2>

          {/* 心情选择 */}
          <div className="grid grid-cols-5 gap-3 mb-6">
            {moodTypes.map((mood) => (
              <button
                key={mood.value}
                onClick={() => setSelectedMood(mood.value)}
                className={`flex flex-col items-center p-4 rounded-xl transition-all ${
                  selectedMood === mood.value
                    ? 'ring-2 ring-offset-2'
                    : 'hover:bg-gray-50'
                }`}
                style={{
                  backgroundColor:
                    selectedMood === mood.value ? `${mood.color}20` : undefined,
                }}
              >
                <span className="text-3xl mb-2">{mood.emoji}</span>
                <span
                  className="text-sm font-medium"
                  style={{ color: selectedMood === mood.value ? mood.color : '#6b7280' }}
                >
                  {mood.label}
                </span>
              </button>
            ))}
          </div>

          {/* 备注 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              今天发生了什么？（可选）
            </label>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="记录一下今天的心情..."
              className="border-gray-200 focus:border-rose-300 focus:ring-rose-200 rounded-xl resize-none"
              rows={3}
            />
          </div>

          {/* 提交按钮 */}
          <Button
            onClick={handleSubmit}
            disabled={!selectedMood}
            className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl"
          >
            {todayMood ? '更新记录' : '记录心情'}
          </Button>

          {/* 成功提示 */}
          {showSuccess && (
            <div className="mt-4 p-3 bg-green-50 text-green-600 rounded-xl text-center text-sm">
              心情记录成功！继续保持
            </div>
          )}
        </div>

        {/* 心情日历 */}
        <div className="bg-white rounded-2xl shadow-lg shadow-rose-100/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">心情日历</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-medium">
                {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
              </span>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 星期标题 */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['日', '一', '二', '三', '四', '五', '六'].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-medium text-gray-500 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* 日期网格 */}
          <div className="grid grid-cols-7 gap-2">
            {getDaysInMonth(currentMonth).map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} />;
              }

              const mood = getMoodForDate(day);
              const isToday =
                day === new Date().getDate() &&
                currentMonth.getMonth() === new Date().getMonth() &&
                currentMonth.getFullYear() === new Date().getFullYear();

              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-xl text-sm ${
                    isToday
                      ? 'ring-2 ring-rose-500 ring-offset-2'
                      : ''
                  }`}
                  style={{
                    backgroundColor: mood ? `${mood.color}30` : '#f3f4f6',
                  }}
                >
                  {mood ? (
                    <span className="text-xl">{mood.emoji}</span>
                  ) : (
                    <span className="text-gray-400">{day}</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* 图例 */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-6 border-t border-gray-100">
            {moodTypes.map((mood) => (
              <div key={mood.value} className="flex items-center gap-1.5">
                <span className="text-lg">{mood.emoji}</span>
                <span className="text-sm text-gray-500">{mood.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
