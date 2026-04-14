import { useState } from 'react';
import {
  Wind,
  Hand,
  Eye,
  Ear,
  Brain,
  Heart,
  ChevronRight,
  RotateCcw,
  Home,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FirstAidTool {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  steps: string[];
}

const firstAidTools: FirstAidTool[] = [
  {
    id: '5-4-3-2-1',
    title: '5-4-3-2-1 grounding',
    description: '通过感官体验回到当下，缓解焦虑和恐慌',
    icon: Eye,
    color: 'from-blue-400 to-cyan-400',
    steps: [
      '说出你看到的5样东西',
      '触摸你感受到的4样东西',
      '说出你听到的3种声音',
      '说出你闻到的2种气味',
      '说出你尝到的1种味道',
    ],
  },
  {
    id: 'box-breathing',
    title: '盒式呼吸',
    description: '快速平复情绪，恢复内心平静',
    icon: Wind,
    color: 'from-emerald-400 to-teal-400',
    steps: [
      '深吸气4秒',
      '屏住呼吸4秒',
      '缓慢呼气4秒',
      '再次屏息4秒',
      '重复4-6个循环',
    ],
  },
  {
    id: 'butterfly-hug',
    title: '蝴蝶拥抱',
    description: '自我安抚技巧，提供安全感和 comfort',
    icon: Hand,
    color: 'from-rose-400 to-pink-400',
    steps: [
      '双臂交叉放在胸前',
      '双手放在肩膀上',
      '左右手交替轻拍肩膀',
      '配合缓慢深呼吸',
      '持续1-2分钟',
    ],
  },
  {
    id: 'progressive-relaxation',
    title: '快速肌肉放松',
    description: '释放身体紧张，缓解压力反应',
    icon: Brain,
    color: 'from-violet-400 to-purple-400',
    steps: [
      '握紧拳头5秒，然后放松',
      '耸起肩膀5秒，然后放松',
      '收紧腹部5秒，然后放松',
      '绷紧腿部5秒，然后放松',
      '感受全身的放松感',
    ],
  },
  {
    id: 'positive-affirmations',
    title: '积极自我对话',
    description: '用温暖的话语安抚自己',
    icon: Heart,
    color: 'from-amber-400 to-orange-400',
    steps: [
      '深呼吸3次',
      '对自己说：这也会过去',
      '我已经度过了困难时刻',
      '我有能力应对这个挑战',
      '我值得被善待，包括被自己善待',
    ],
  },
  {
    id: 'sensory-soothing',
    title: '感官安抚',
    description: '利用感官刺激快速 calming down',
    icon: Ear,
    color: 'from-indigo-400 to-blue-400',
    steps: [
      '握住一个冰凉的物体',
      '或者闻一闻喜欢的香味',
      '听一段舒缓的音乐',
      '或者嚼一颗薄荷糖',
      '专注于这个感官体验',
    ],
  },
];

interface FirstAidKitProps {
  onPageChange?: (page: string) => void;
}

export function FirstAidKit({ onPageChange }: FirstAidKitProps) {
  const [selectedTool, setSelectedTool] = useState<FirstAidTool | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const handleStart = (tool: FirstAidTool) => {
    setSelectedTool(tool);
    setCurrentStep(0);
  };

  const handleNext = () => {
    if (selectedTool && currentStep < selectedTool.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(0);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            <span>情绪急救</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">情绪急救工具箱</h1>
          <p className="text-gray-600">当你感到焦虑、恐慌或不知所措时，这些技巧可以帮助你快速平复</p>
        </div>

        {/* 紧急提示 */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-8">
          <p className="text-red-700 text-sm text-center">
            <strong>紧急情况：</strong>如果你有自伤或伤害他人的想法，请立即拨打心理危机热线{' '}
            <a href="tel:400-161-9995" className="underline font-bold">
              400-161-9995
            </a>
          </p>
        </div>

        {/* 工具网格 */}
        {!selectedTool && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {firstAidTools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => handleStart(tool)}
                className="group bg-white rounded-2xl p-6 shadow-lg shadow-rose-100/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-left"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <tool.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2 group-hover:text-rose-500 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-gray-500 text-sm">{tool.description}</p>
                <div className="flex items-center gap-1 mt-4 text-rose-500 text-sm">
                  <span>开始练习</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* 练习界面 */}
        {selectedTool && (
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => setSelectedTool(null)}
              className="mb-4 text-gray-500 hover:text-rose-500 transition-colors"
            >
              返回工具箱
            </button>

            <div className="bg-white rounded-3xl shadow-xl shadow-rose-100/50 p-8">
              {/* 标题 */}
              <div className="text-center mb-8">
                <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${selectedTool.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <selectedTool.icon className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">{selectedTool.title}</h2>
                <p className="text-gray-500 mt-2">{selectedTool.description}</p>
              </div>

              {/* 进度条 */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">
                    步骤 {currentStep + 1} / {selectedTool.steps.length}
                  </span>
                  <span className="text-sm font-medium text-rose-500">
                    {Math.round(((currentStep + 1) / selectedTool.steps.length) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${selectedTool.color} transition-all duration-500`}
                    style={{
                      width: `${((currentStep + 1) / selectedTool.steps.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* 当前步骤 */}
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 mb-8 text-center">
                <p className="text-2xl font-medium text-gray-800 leading-relaxed">
                  {selectedTool.steps[currentStep]}
                </p>
              </div>

              {/* 控制按钮 */}
              <div className="flex gap-4">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="flex-1 rounded-xl border-gray-200"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  重新开始
                </Button>
                <Button
                  onClick={handleNext}
                  className={`flex-1 rounded-xl bg-gradient-to-r ${selectedTool.color} text-white`}
                >
                  {currentStep < selectedTool.steps.length - 1 ? (
                    <>
                      下一步
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    '完成'
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* 底部提示 */}
        {!selectedTool && (
          <div className="mt-12 bg-amber-50 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-bold text-amber-800 mb-2">温馨提示</h3>
                <p className="text-amber-700 text-sm leading-relaxed">
                  这些技巧可以帮助你在紧急情况下平复情绪，但不能替代专业的心理治疗。
                  如果你经常感到焦虑、抑郁或情绪困扰，建议寻求专业心理咨询师的帮助。
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
