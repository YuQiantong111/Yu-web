import { useState, useEffect, useCallback } from 'react';
import type { TestRecord, UserStats, DailyMood } from '@/types';

const USER_STATS_KEY = 'xinqing_user_stats';
const MOOD_HISTORY_KEY = 'xinqing_mood_history';
const ACHIEVEMENTS_KEY = 'xinqing_achievements';
const SLEEP_PLAN_KEY = 'xinqing_sleep_plan';

const defaultUserStats: UserStats = {
  totalTests: 0,
  lastTestDate: null,
  testHistory: [],
  favoriteResources: [],
  moodHistory: [],
  achievements: [],
  meditationMinutes: 0,
  breathingCount: 0,
  articlesRead: [],
};

export function useLocalStorage() {
  const [userStats, setUserStats] = useState<UserStats>(defaultUserStats);
  const [moodHistory, setMoodHistory] = useState<DailyMood[]>([]);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [sleepPlanProgress, setSleepPlanProgress] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 从 localStorage 加载数据
  useEffect(() => {
    try {
      const storedStats = localStorage.getItem(USER_STATS_KEY);
      if (storedStats) {
        const parsed = JSON.parse(storedStats);
        setUserStats({
          ...defaultUserStats,
          ...parsed,
        });
      }

      const storedMoods = localStorage.getItem(MOOD_HISTORY_KEY);
      if (storedMoods) {
        setMoodHistory(JSON.parse(storedMoods));
      }

      const storedAchievements = localStorage.getItem(ACHIEVEMENTS_KEY);
      if (storedAchievements) {
        setAchievements(JSON.parse(storedAchievements));
      }

      const storedSleepPlan = localStorage.getItem(SLEEP_PLAN_KEY);
      if (storedSleepPlan) {
        setSleepPlanProgress(JSON.parse(storedSleepPlan));
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    }
    setIsLoaded(true);
  }, []);

  // 保存到 localStorage
  const saveToStorage = useCallback((key: string, data: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }, []);

  // 添加测评记录
  const addTestRecord = useCallback((record: TestRecord) => {
    setUserStats((prev) => {
      const newStats = {
        ...prev,
        totalTests: prev.totalTests + 1,
        lastTestDate: record.timestamp,
        testHistory: [record, ...prev.testHistory].slice(0, 50),
      };
      saveToStorage(USER_STATS_KEY, newStats);
      return newStats;
    });
  }, [saveToStorage]);

  // 获取特定量表的历史记录
  const getScaleHistory = useCallback((scaleId: string): TestRecord[] => {
    return userStats.testHistory.filter((record) => record.scaleId === scaleId);
  }, [userStats.testHistory]);

  // 添加心情记录
  const addMood = useCallback((mood: DailyMood) => {
    setMoodHistory((prev) => {
      const newHistory = [mood, ...prev].slice(0, 365);
      saveToStorage(MOOD_HISTORY_KEY, newHistory);
      return newHistory;
    });
  }, [saveToStorage]);

  // 获取今日心情
  const getTodayMood = useCallback((): DailyMood | undefined => {
    const today = new Date().toISOString().split('T')[0];
    return moodHistory.find((m) => m.date === today);
  }, [moodHistory]);

  // 获取连续记录天数
  const getStreakDays = useCallback((): number => {
    if (moodHistory.length === 0) return 0;
    
    const sorted = [...moodHistory].sort((a, b) => b.timestamp - a.timestamp);
    let streak = 0;
    let currentDate = new Date();
    
    for (const mood of sorted) {
      const moodDate = new Date(mood.date);
      const diffDays = Math.floor((currentDate.getTime() - moodDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 1) {
        streak++;
        currentDate = moodDate;
      } else {
        break;
      }
    }
    
    return streak;
  }, [moodHistory]);

  // 添加冥想时间
  const addMeditationTime = useCallback((minutes: number) => {
    setUserStats((prev) => {
      const newStats = {
        ...prev,
        meditationMinutes: prev.meditationMinutes + minutes,
      };
      saveToStorage(USER_STATS_KEY, newStats);
      return newStats;
    });
  }, [saveToStorage]);

  // 添加阅读文章
  const addArticleRead = useCallback((articleId: string) => {
    setUserStats((prev) => {
      if (prev.articlesRead.includes(articleId)) return prev;
      const newStats = {
        ...prev,
        articlesRead: [...prev.articlesRead, articleId],
      };
      saveToStorage(USER_STATS_KEY, newStats);
      return newStats;
    });
  }, [saveToStorage]);

  // 解锁成就
  const unlockAchievement = useCallback((achievementId: string) => {
    setAchievements((prev) => {
      if (prev.includes(achievementId)) return prev;
      const newAchievements = [...prev, achievementId];
      saveToStorage(ACHIEVEMENTS_KEY, newAchievements);
      return newAchievements;
    });
  }, [saveToStorage]);

  // 更新睡眠计划进度
  const updateSleepPlanProgress = useCallback((completedDays: number[]) => {
    setSleepPlanProgress(completedDays);
    saveToStorage(SLEEP_PLAN_KEY, completedDays);
  }, [saveToStorage]);

  // 清空所有数据
  const clearAllData = useCallback(() => {
    setUserStats(defaultUserStats);
    setMoodHistory([]);
    setAchievements([]);
    setSleepPlanProgress([]);
    localStorage.removeItem(USER_STATS_KEY);
    localStorage.removeItem(MOOD_HISTORY_KEY);
    localStorage.removeItem(ACHIEVEMENTS_KEY);
    localStorage.removeItem(SLEEP_PLAN_KEY);
  }, []);

  return {
    userStats,
    moodHistory,
    achievements,
    sleepPlanProgress,
    isLoaded,
    addTestRecord,
    getScaleHistory,
    addMood,
    getTodayMood,
    getStreakDays,
    addMeditationTime,
    addArticleRead,
    unlockAchievement,
    updateSleepPlanProgress,
    clearAllData,
  };
}
