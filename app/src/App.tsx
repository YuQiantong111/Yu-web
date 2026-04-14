import { useState, useEffect } from 'react';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Stats } from './sections/Stats';
import { ScaleList } from './sections/ScaleList';
import { About } from './sections/About';
import { Intervention } from './sections/Intervention';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { CTA } from './sections/CTA';
import { Footer } from './sections/Footer';
import { TestPage } from './sections/TestPage';
import { ReportPage } from './sections/ReportPage';
import { CommunityPage } from './sections/CommunityPage';
import { InterventionPage } from './sections/InterventionPage';
import { MoodTracker } from './sections/MoodTracker';
import { KnowledgeBase } from './sections/KnowledgeBase';
import { FirstAidKit } from './sections/FirstAidKit';
import { MeditationTimer } from './sections/MeditationTimer';
import { SleepPlanPage } from './sections/SleepPlan';
import { AchievementsPage } from './sections/Achievements';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import type { Scale, TestRecord } from './types';

type Page =
  | 'home'
  | 'scales'
  | 'intervention'
  | 'community'
  | 'test'
  | 'report'
  | 'mood'
  | 'knowledge'
  | 'firstaid'
  | 'meditation'
  | 'sleepplan'
  | 'achievements'
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'contact';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedScale, setSelectedScale] = useState<Scale | null>(null);
  const [testRecord, setTestRecord] = useState<TestRecord | null>(null);
  const {
    isLoaded,
    addTestRecord,
    getScaleHistory,
    moodHistory,
    addMood,
    getStreakDays,
    addMeditationTime,
    addArticleRead,
    achievements,
    sleepPlanProgress,
    updateSleepPlanProgress,
    userStats,
  } = useLocalStorage();

  const scrollRef = useScrollAnimation();

  // 页面切换时滚动到顶部
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handlePageChange = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleStartTest = (scale: Scale) => {
    setSelectedScale(scale);
    setCurrentPage('test');
  };

  const handleTestComplete = (record: TestRecord) => {
    setTestRecord(record);
    addTestRecord(record);
    setCurrentPage('report');
  };

  const handleRetakeTest = () => {
    if (selectedScale) {
      setCurrentPage('test');
    }
  };

  const handleBackFromTest = () => {
    setSelectedScale(null);
    setCurrentPage('scales');
  };

  const handleBackFromReport = () => {
    setTestRecord(null);
    setSelectedScale(null);
    setCurrentPage('home');
  };

  const handleMeditationComplete = (minutes: number) => {
    addMeditationTime(minutes);
  };

  // 渲染当前页面
  const renderPage = () => {
    switch (currentPage) {
      case 'test':
        if (selectedScale) {
          return (
            <TestPage
              scale={selectedScale}
              onBack={handleBackFromTest}
              onComplete={handleTestComplete}
            />
          );
        }
        return null;

      case 'report':
        if (selectedScale && testRecord) {
          const history = getScaleHistory(selectedScale.id);
          return (
            <ReportPage
              scale={selectedScale}
              record={testRecord}
              history={history}
              onBack={handleBackFromReport}
              onRetake={handleRetakeTest}
            />
          );
        }
        return null;

      case 'scales':
        return (
          <div className="pt-20">
            <ScaleList onStartTest={handleStartTest} />
          </div>
        );

      case 'community':
        return <CommunityPage onPageChange={handlePageChange} />;

      case 'intervention':
        return <InterventionPage onPageChange={handlePageChange} />;

      case 'mood':
        return (
          <MoodTracker
            moodHistory={moodHistory}
            onAddMood={addMood}
            streakDays={getStreakDays()}
            onPageChange={handlePageChange}
          />
        );

      case 'knowledge':
        return (
          <KnowledgeBase
            articlesRead={userStats.articlesRead}
            onArticleRead={addArticleRead}
            onPageChange={handlePageChange}
          />
        );

      case 'firstaid':
        return <FirstAidKit onPageChange={handlePageChange} />;

      case 'meditation':
        return <MeditationTimer onMeditationComplete={handleMeditationComplete} onPageChange={handlePageChange} />;

      case 'sleepplan':
        return (
          <SleepPlanPage
            progress={sleepPlanProgress}
            onUpdateProgress={updateSleepPlanProgress}
          />
        );

      case 'achievements':
        return (
          <AchievementsPage
            unlockedAchievements={achievements}
          />
        );

      case 'home':
      default:
        return (
          <div ref={scrollRef}>
            <Hero onPageChange={handlePageChange} />
            <Stats />
            <ScaleList onStartTest={handleStartTest} />
            <About />
            <Intervention onPageChange={handlePageChange} />
            <Testimonials />
            <FAQ />
            <CTA onPageChange={handlePageChange} />
            <Footer onPageChange={handlePageChange} />
          </div>
        );
    }
  };

  // 全屏页面不显示导航栏
  const isFullPage = [
    'test',
    'report',
    'community',
    'intervention',
    'mood',
    'knowledge',
    'firstaid',
    'meditation',
    'sleepplan',
    'achievements',
  ].includes(currentPage);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-rose-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {!isFullPage && (
        <Navbar currentPage={currentPage} onPageChange={handlePageChange} />
      )}
      <main>{renderPage()}</main>
    </div>
  );
}

export default App;
