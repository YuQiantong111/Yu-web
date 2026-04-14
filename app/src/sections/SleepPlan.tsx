import { useState } from 'react';
import {
  Moon,
  Check,
  Trophy,
  Calendar,
  Clock,
  Sparkles,
  Home,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sleepPlan } from '@/data/scales';

interface SleepPlanProps {
  progress: number[];
  onUpdateProgress: (completedDays: number[]) => void;
  onPageChange?: (page: string) => void;
}

export function SleepPlanPage({ progress, onUpdateProgress, onPageChange }: SleepPlanProps) {
  const [currentDay, setCurrentDay] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);

  const completedDays = progress.length;
  const completionRate = Math.round((completedDays / sleepPlan.days.length) * 100);

  const handleCompleteDay = (day: number) => {
    if (!progress.includes(day)) {
      const newProgress = [...progress, day].sort((a, b) => a - b);
      onUpdateProgress(newProgress);
      
      if (newProgress.length === sleepPlan.days.length) {
        setShowCelebration(true);
      }
    }
  };

  const isDayCompleted = (day: number) => progress.includes(day);
  const isDayUnlocked = (day: number) => day === 1 || progress.includes(day - 1);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white pt-20 pb-12">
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium mb-4">
            <Moon className="w-4 h-4" />
            <span>睡眠改善</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{sleepPlan.title}</h1>
          <p className="text-gray-600">{sleepPlan.description}</p>
        </div>

        {/* 进度概览 */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <p className="text-3xl font-bold">{completedDays}/{sleepPlan.days.length}</p>
                <p className="text-white/80">已完成天数</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">{completionRate}%</p>
              <p className="text-white/80">完成进度</p>
            </div>
          </div>
          <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* 今日任务 */}
        <div className="bg-white rounded-2xl shadow-lg shadow-indigo-100/50 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-indigo-500" />
            <h2 className="text-xl font-bold text-gray-800">今日任务</h2>
          </div>

          {sleepPlan.days.map((day) => {
            if (day.day !== currentDay) return null;

            return (
              <div key={day.day}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-800">
                    第{day.day}天：{day.title}
                  </h3>
                  {isDayCompleted(day.day) ? (
                    <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                      已完成
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium">
                      进行中
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {day.tasks.map((task, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl"
                    >
                      <div className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-gray-700">{task}</p>
                    </div>
                  ))}
                </div>

                {!isDayCompleted(day.day) && (
                  <Button
                    onClick={() => handleCompleteDay(day.day)}
                    className="w-full mt-6 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    完成今日任务
                  </Button>
                )}
              </div>
            );
          })}
        </div>

        {/* 日程表 */}
        <div className="bg-white rounded-2xl shadow-lg shadow-indigo-100/50 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Clock className="w-5 h-5 text-indigo-500" />
            <h2 className="text-xl font-bold text-gray-800">21天日程</h2>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {sleepPlan.days.map((day) => {
              const completed = isDayCompleted(day.day);
              const unlocked = isDayUnlocked(day.day);

              return (
                <button
                  key={day.day}
                  onClick={() => setCurrentDay(day.day)}
                  disabled={!unlocked}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-all ${
                    completed
                      ? 'bg-green-100 text-green-600'
                      : currentDay === day.day
                      ? 'bg-indigo-500 text-white'
                      : unlocked
                      ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      : 'bg-gray-50 text-gray-300 cursor-not-allowed'
                  }`}
                >
                  <span className="text-xs">Day</span>
                  <span className="font-bold">{day.day}</span>
                  {completed && <Check className="w-3 h-3 mt-1" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 完成庆祝 */}
        {showCelebration && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 text-center max-w-md mx-4">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">恭喜完成！</h2>
              <p className="text-gray-600 mb-6">
                你已经完成了21天睡眠改善计划！坚持这些好习惯，你的睡眠质量会持续改善。
              </p>
              <Button
                onClick={() => setShowCelebration(false)}
                className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl px-8"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                太棒了！
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
