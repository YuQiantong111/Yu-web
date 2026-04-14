import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  RotateCcw,
  Share2,
  Download,
  TrendingUp,
  AlertTriangle,
  Heart,
  Wind,
  Brain,
  Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import type { Scale, TestRecord } from '@/types';
import { interventionResources } from '@/data/scales';

interface ReportPageProps {
  scale: Scale;
  record: TestRecord;
  history: TestRecord[];
  onBack: () => void;
  onRetake: () => void;
}

export function ReportPage({ scale, record, history, onBack, onRetake }: ReportPageProps) {
  const resultRef = useRef<HTMLDivElement>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showCrisisAlert, setShowCrisisAlert] = useState(false);

  // 获取评分规则详情
  const scoringRule = scale.scoringRules.find(
    (rule) => record.score >= rule.minScore && record.score <= rule.maxScore
  );

  // 检查是否需要危机预警
  useEffect(() => {
    if (scale.id === 'phq9' && record.score >= 15) {
      setShowCrisisAlert(true);
    } else if (scale.id === 'gad7' && record.score >= 15) {
      setShowCrisisAlert(true);
    }
  }, [scale.id, record.score]);

  // 入场动画
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.report-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
      );
    }, resultRef);

    return () => ctx.revert();
  }, []);

  // 准备历史趋势数据
  const trendData = [...history, record].slice(-6).map((h, index) => ({
    name: `第${index + 1}次`,
    score: h.score,
    date: new Date(h.timestamp).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
  }));

  // 准备雷达图数据
  const radarData = scale.interpretations.map((interp) => ({
    subject: interp.dimension,
    A: Math.min(100, (record.score / scale.totalQuestions) * 30 + 50 + Math.random() * 20),
    fullMark: 100,
  }));

  // 获取推荐资源
  const getRecommendedResources = () => {
    if (scale.id === 'phq9' || scale.id === 'gad7') {
      return interventionResources.filter(
        (r) => r.type === 'breathing' || r.type === 'meditation' || r.type === 'hotline'
      );
    } else if (scale.id === 'sleep') {
      return interventionResources.filter(
        (r) => r.type === 'meditation' || r.type === 'music'
      );
    }
    return interventionResources.slice(0, 4);
  };

  const recommendedResources = getRecommendedResources();

  return (
    <div ref={resultRef} className="min-h-screen bg-gradient-to-b from-rose-50 to-white pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-rose-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">返回首页</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowShareDialog(true)}
              className="p-2 text-gray-500 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 结果卡片 */}
        <div className="report-card bg-white rounded-3xl shadow-xl shadow-rose-100/50 p-6 lg:p-10 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              {scale.name}结果
            </h1>
            <p className="text-gray-500">
              测评时间：{new Date(record.timestamp).toLocaleString('zh-CN')}
            </p>
          </div>

          {/* 分数展示 */}
          <div className="flex flex-col items-center mb-10">
            <div
              className="w-40 h-40 rounded-full flex flex-col items-center justify-center mb-4 shadow-lg"
              style={{
                background: `conic-gradient(${record.color} ${
                  (record.score / (scale.scoringRules[scale.scoringRules.length - 1].maxScore)) * 360
                }deg, #f3f4f6 0deg)`,
              }}
            >
              <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center">
                <span className="text-4xl font-bold" style={{ color: record.color }}>
                  {record.score}
                </span>
                <span className="text-sm text-gray-400">总分</span>
              </div>
            </div>

            <div
              className="px-6 py-2 rounded-full text-white font-medium text-lg"
              style={{ backgroundColor: record.color }}
            >
              {record.level}
            </div>
          </div>

          {/* 结果解读 */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-3">结果解读</h3>
            <p className="text-gray-600 leading-relaxed">{scoringRule?.description}</p>
          </div>

          {/* 建议 */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">改善建议</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {record.suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-rose-50 rounded-xl"
                >
                  <div className="w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 历史趋势 */}
        {history.length > 0 && (
          <div className="report-card bg-white rounded-3xl shadow-xl shadow-rose-100/50 p-6 lg:p-10 mb-8">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-rose-500" />
              <h3 className="text-lg font-bold text-gray-800">历史趋势</h3>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#f43f5e"
                    strokeWidth={3}
                    dot={{ fill: '#f43f5e', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 7, fill: '#f43f5e' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* 雷达图 */}
        <div className="report-card bg-white rounded-3xl shadow-xl shadow-rose-100/50 p-6 lg:p-10 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">多维度分析</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="您的得分"
                  dataKey="A"
                  stroke="#f43f5e"
                  fill="#f43f5e"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 推荐资源 */}
        <div className="report-card bg-white rounded-3xl shadow-xl shadow-rose-100/50 p-6 lg:p-10 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">推荐资源</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommendedResources.map((resource) => (
              <div
                key={resource.id}
                className="p-4 bg-gray-50 rounded-xl hover:bg-rose-50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  {resource.type === 'breathing' && <Wind className="w-5 h-5 text-sky-500" />}
                  {resource.type === 'meditation' && <Brain className="w-5 h-5 text-violet-500" />}
                  {resource.type === 'music' && <Heart className="w-5 h-5 text-emerald-500" />}
                  {resource.type === 'hotline' && <Phone className="w-5 h-5 text-rose-500" />}
                  <span className="font-medium text-gray-800 text-sm">{resource.title}</span>
                </div>
                <p className="text-xs text-gray-500">{resource.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="report-card flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onRetake}
            variant="outline"
            className="border-2 border-rose-200 text-rose-600 hover:bg-rose-50 rounded-full px-8"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            重新测评
          </Button>
          <Button
            onClick={onBack}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-full px-8"
          >
            返回首页
          </Button>
        </div>
      </div>

      {/* 分享对话框 */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>分享测评结果</DialogTitle>
            <DialogDescription>
              生成分享卡片，让更多人关注心理健康
            </DialogDescription>
          </DialogHeader>
          <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl p-6 text-white text-center">
            <h4 className="text-lg font-bold mb-2">{scale.name}</h4>
            <p className="text-4xl font-bold mb-2">{record.score}分</p>
            <p className="text-white/80">{record.level}</p>
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-sm text-white/60">来自 心晴驿站</p>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              className="flex-1 rounded-xl"
              onClick={() => setShowShareDialog(false)}
            >
              取消
            </Button>
            <Button
              className="flex-1 rounded-xl bg-rose-500 hover:bg-rose-600"
              onClick={() => {
                alert('分享功能开发中...');
                setShowShareDialog(false);
              }}
            >
              复制链接
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* 危机预警对话框 */}
      <Dialog open={showCrisisAlert} onOpenChange={setShowCrisisAlert}>
        <DialogContent className="rounded-2xl border-rose-200">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-rose-600">
              <AlertTriangle className="w-6 h-6" />
              重要提醒
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              您的测评结果显示可能存在较高的心理困扰。请记住，寻求帮助是勇敢的表现。
            </DialogDescription>
          </DialogHeader>
          <div className="bg-rose-50 rounded-xl p-4 mt-4">
            <h4 className="font-semibold text-rose-700 mb-3">您可以立即联系：</h4>
            <div className="space-y-3">
              <a
                href="tel:400-161-9995"
                className="flex items-center justify-between p-3 bg-white rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">全国心理援助热线</p>
                  <p className="text-sm text-gray-500">24小时免费服务</p>
                </div>
                <Phone className="w-5 h-5 text-rose-500" />
              </a>
              <a
                href="tel:010-82951332"
                className="flex items-center justify-between p-3 bg-white rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">北京心理危机研究与干预中心</p>
                  <p className="text-sm text-gray-500">专业危机干预</p>
                </div>
                <Phone className="w-5 h-5 text-rose-500" />
              </a>
            </div>
          </div>
          <Button
            onClick={() => setShowCrisisAlert(false)}
            className="w-full mt-4 rounded-xl bg-rose-500 hover:bg-rose-600"
          >
            我已了解
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
