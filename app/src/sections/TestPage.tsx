import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ChevronRight, ChevronLeft, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import type { Scale, TestRecord } from '@/types';

interface TestPageProps {
  scale: Scale;
  onBack: () => void;
  onComplete: (record: TestRecord) => void;
}

export function TestPage({ scale, onBack, onComplete }: TestPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const questionRef = useRef<HTMLDivElement>(null);
  const progress = ((currentQuestion + 1) / scale.totalQuestions) * 100;

  // 题目切换动画
  useEffect(() => {
    if (questionRef.current) {
      gsap.fromTo(
        questionRef.current,
        {
          opacity: 0,
          x: direction === 'next' ? 50 : -50,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          ease: 'power3.out',
        }
      );
    }
  }, [currentQuestion, direction]);

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);

    // 自动进入下一题
    if (currentQuestion < scale.totalQuestions - 1) {
      setDirection('next');
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setDirection('prev');
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < scale.totalQuestions - 1 && answers[currentQuestion] !== undefined) {
      setDirection('next');
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmit = () => {
    // 计算总分
    const totalScore = answers.reduce((sum, val) => sum + val, 0);

    // 查找对应的评分规则
    const scoringRule = scale.scoringRules.find(
      (rule) => totalScore >= rule.minScore && totalScore <= rule.maxScore
    );

    if (scoringRule) {
      const record: TestRecord = {
        id: Date.now().toString(),
        scaleId: scale.id,
        scaleName: scale.name,
        score: totalScore,
        level: scoringRule.level,
        color: scoringRule.color,
        answers,
        timestamp: Date.now(),
        suggestions: scoringRule.suggestions,
      };
      onComplete(record);
    }
  };

  const isLastQuestion = currentQuestion === scale.totalQuestions - 1;
  const canSubmit = isLastQuestion && answers.length === scale.totalQuestions;
  const canGoNext = answers[currentQuestion] !== undefined && !isLastQuestion;

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white pt-20 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setShowExitDialog(true)}
            className="flex items-center gap-2 text-gray-600 hover:text-rose-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">退出测评</span>
          </button>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>预计{scale.totalQuestions * 2}分钟</span>
          </div>
        </div>

        {/* 进度条 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">
              题目 {currentQuestion + 1} / {scale.totalQuestions}
            </span>
            <span className="text-sm font-medium text-rose-500">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-rose-100" />
        </div>

        {/* 题目卡片 */}
        <div
          ref={questionRef}
          className="bg-white rounded-3xl shadow-xl shadow-rose-100/50 p-6 lg:p-10 mb-8"
        >
          {/* 题目 */}
          <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
            {scale.questions[currentQuestion].text}
          </h2>

          {/* 选项 */}
          <div className="space-y-3">
            {scale.questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.value)}
                className={`w-full text-left p-4 lg:p-5 rounded-2xl border-2 transition-all duration-300 ${
                  answers[currentQuestion] === option.value
                    ? 'border-rose-500 bg-rose-50 shadow-md'
                    : 'border-gray-100 hover:border-rose-200 hover:bg-rose-50/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      answers[currentQuestion] === option.value
                        ? 'bg-rose-500 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span
                    className={`text-base lg:text-lg ${
                      answers[currentQuestion] === option.value
                        ? 'text-rose-700 font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 导航按钮 */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${
              currentQuestion === 0
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-gray-600 hover:text-rose-500 hover:bg-rose-50'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            上一题
          </button>

          {canSubmit ? (
            <Button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl px-8 py-3 shadow-lg shadow-rose-200"
            >
              查看结果
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!canGoNext}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${
                !canGoNext
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-gray-600 hover:text-rose-500 hover:bg-rose-50'
              }`}
            >
              下一题
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* 题目导航点 */}
        <div className="flex justify-center gap-2 mt-8">
          {scale.questions.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (answers[index] !== undefined || index <= currentQuestion) {
                  setDirection(index > currentQuestion ? 'next' : 'prev');
                  setCurrentQuestion(index);
                }
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentQuestion
                  ? 'w-8 bg-rose-500'
                  : answers[index] !== undefined
                  ? 'bg-rose-300'
                  : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 退出确认对话框 */}
      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              确认退出测评？
            </AlertDialogTitle>
            <AlertDialogDescription>
              退出后您的答题进度将不会保存，确定要退出吗？
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowExitDialog(false)}
              className="flex-1 rounded-xl"
            >
              继续测评
            </Button>
            <Button
              onClick={onBack}
              variant="destructive"
              className="flex-1 rounded-xl"
            >
              确认退出
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
