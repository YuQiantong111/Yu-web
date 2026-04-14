import { useState } from 'react';
import {
  Wind,
  Brain,
  Music,
  Phone,
  Clock,
  Play,
  Pause,
  Heart,
  Info,
  FileText,
  Activity,
  Moon,
  Sparkles,
  Home,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { interventionResources, sleepPlan } from '@/data/scales';
import type { InterventionResource } from '@/types';

interface InterventionPageProps {
  onPageChange?: (page: string) => void;
}

export function InterventionPage({ onPageChange }: InterventionPageProps) {
  const [activeResource, setActiveResource] = useState<InterventionResource | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDetail, setShowDetail] = useState<InterventionResource | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const resourcesByType = {
    breathing: interventionResources.filter((r) => r.type === 'breathing'),
    meditation: interventionResources.filter((r) => r.type === 'meditation'),
    music: interventionResources.filter((r) => r.type === 'music'),
    cbt: interventionResources.filter((r) => r.type === 'cbt'),
    pmr: interventionResources.filter((r) => r.type === 'pmr'),
    hotline: interventionResources.filter((r) => r.type === 'hotline'),
  };

  const typeConfig: Record<string, {
    title: string;
    description: string;
    icon: React.ElementType;
    color: string;
    bgColor: string;
    textColor: string;
  }> = {
    breathing: {
      title: '呼吸练习',
      description: '通过调节呼吸节奏，快速缓解焦虑和压力，恢复内心平静',
      icon: Wind,
      color: 'from-sky-400 to-blue-500',
      bgColor: 'bg-sky-50',
      textColor: 'text-sky-600',
    },
    meditation: {
      title: '正念冥想',
      description: '培养专注力，提升自我觉察，建立与内心的深层连接',
      icon: Brain,
      color: 'from-violet-400 to-purple-500',
      bgColor: 'bg-violet-50',
      textColor: 'text-violet-600',
    },
    music: {
      title: '音乐疗法',
      description: '借助自然声音和舒缓音乐，放松身心，改善睡眠质量',
      icon: Music,
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    cbt: {
      title: '认知行为',
      description: '识别和改变负面思维模式，建立更健康的认知方式',
      icon: FileText,
      color: 'from-amber-400 to-orange-500',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
    pmr: {
      title: '肌肉放松',
      description: '系统性地紧张和放松肌肉群，释放身体压力',
      icon: Activity,
      color: 'from-rose-400 to-pink-500',
      bgColor: 'bg-rose-50',
      textColor: 'text-rose-600',
    },
    hotline: {
      title: '求助热线',
      description: '专业心理援助，24小时为您服务，您并不孤单',
      icon: Phone,
      color: 'from-red-400 to-rose-500',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
    },
  };

  const togglePlay = (resource: InterventionResource) => {
    if (activeResource?.id === resource.id) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveResource(resource);
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            放松训练资源
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            基于循证心理学的放松训练方法，帮助您缓解压力、改善睡眠、提升心理健康
          </p>
        </div>

        {/* 睡眠计划卡片 */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                <Moon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{sleepPlan.title}</h3>
                <p className="text-white/80">{sleepPlan.description}</p>
              </div>
            </div>
            <Button
              onClick={() => onPageChange?.('sleepplan')}
              className="bg-white text-indigo-600 hover:bg-indigo-50 rounded-full px-6"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              开始计划
            </Button>
          </div>
        </div>

        {/* 类型筛选 */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedType(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !selectedType
                ? 'bg-rose-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            全部
          </button>
          {Object.entries(typeConfig).map(([type, config]) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedType === type
                  ? 'bg-rose-500 text-white'
                  : `${config.bgColor} ${config.textColor} hover:opacity-80`
              }`}
            >
              {config.title}
            </button>
          ))}
        </div>

        {/* 资源分类展示 */}
        {(selectedType ? [selectedType] : Object.keys(resourcesByType)).map(
          (type) => {
            const resources = resourcesByType[type as keyof typeof resourcesByType];
            if (!resources || resources.length === 0) return null;

            const config = typeConfig[type];

            return (
              <div key={type} className="mb-12">
                {/* 分类标题 */}
                {!selectedType && (
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center shadow-lg`}
                    >
                      <config.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">{config.title}</h2>
                      <p className="text-sm text-gray-500">{config.description}</p>
                    </div>
                  </div>
                )}

                {/* 资源卡片 */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {resources.map((resource) => (
                    <div
                      key={resource.id}
                      className={`group relative p-5 rounded-2xl ${config.bgColor} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center`}
                        >
                          <config.icon className="w-5 h-5 text-white" />
                        </div>
                        {resource.duration && (
                          <div className="flex items-center gap-1 text-sm text-gray-400">
                            <Clock className="w-4 h-4" />
                            <span>{resource.duration}</span>
                          </div>
                        )}
                      </div>

                      <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-rose-500 transition-colors">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">{resource.description}</p>

                      <div className="flex items-center gap-3">
                        {type === 'hotline' ? (
                          <a
                            href={`tel:${resource.contact}`}
                            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl ${config.bgColor} ${config.textColor} font-medium hover:opacity-80 transition-opacity`}
                          >
                            <Phone className="w-4 h-4" />
                            {resource.contact}
                          </a>
                        ) : (
                          <>
                            <button
                              onClick={() => togglePlay(resource)}
                              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                                activeResource?.id === resource.id && isPlaying
                                  ? 'bg-rose-500 text-white'
                                  : `${config.bgColor} ${config.textColor} hover:opacity-80`
                              }`}
                            >
                              {activeResource?.id === resource.id && isPlaying ? (
                                <>
                                  <Pause className="w-4 h-4" />
                                  暂停
                                </>
                              ) : (
                                <>
                                  <Play className="w-4 h-4" />
                                  开始练习
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => setShowDetail(resource)}
                              className="p-2.5 rounded-xl bg-white text-gray-500 hover:bg-gray-100 transition-colors"
                            >
                              <Info className="w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }
        )}

        {/* 温馨提示 */}
        <div className="mt-12 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="font-bold text-amber-800 mb-2">温馨提示</h3>
              <p className="text-amber-700 text-sm leading-relaxed">
                放松训练需要坚持才能看到效果。建议每天练习10-15分钟，持续2-4周。
                如果您的症状严重或持续不缓解，请及时寻求专业医疗帮助。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 详情对话框 */}
      <Dialog open={!!showDetail} onOpenChange={() => setShowDetail(null)}>
        <DialogContent className="rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle>{showDetail?.title}</DialogTitle>
            <DialogDescription className="text-gray-600">
              {showDetail?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <div className="bg-rose-50 rounded-xl p-4">
              <h4 className="font-medium text-rose-700 mb-2">练习方法</h4>
              <p className="text-sm text-rose-600 leading-relaxed">
                {showDetail?.content}
              </p>
            </div>
            {showDetail?.duration && (
              <div className="flex items-center gap-2 mt-4 text-gray-500">
                <Clock className="w-4 h-4" />
                <span className="text-sm">建议时长：{showDetail.duration}</span>
              </div>
            )}
          </div>
          <Button
            onClick={() => setShowDetail(null)}
            className="w-full mt-4 rounded-xl bg-rose-500 hover:bg-rose-600"
          >
            知道了
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
