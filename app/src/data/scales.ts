import type { Scale, InterventionResource, CommunityPost, Article, Achievement } from '@/types';

// PHQ-9 抑郁筛查量表
export const phq9Scale: Scale = {
  id: 'phq9',
  name: 'PHQ-9 抑郁筛查',
  description: 'PHQ-9是国际通用的抑郁症状自评量表，包含9个条目，用于评估过去两周内抑郁症状的严重程度。',
  shortDescription: '专业抑郁症状自评，9题快速筛查',
  image: '/images/scale-phq9.jpg',
  totalQuestions: 9,
  questions: [
    { id: 1, text: '做事时提不起劲或没有兴趣', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 2, text: '感到心情低落、沮丧或绝望', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 3, text: '入睡困难、睡不安稳或睡眠过多', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 4, text: '感觉疲倦或没有活力', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 5, text: '食欲不振或吃太多', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 6, text: '觉得自己很糟、很失败，或让自己或家人失望', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 7, text: '对事物专注有困难，例如阅读报纸或看电视时', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 8, text: '动作或说话速度缓慢到别人已经察觉？或刚好相反——烦躁或坐立不安、动来动去的情况更胜于平常', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 9, text: '有不如死掉或用某种方式伤害自己的念头', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
  ],
  scoringRules: [
    { minScore: 0, maxScore: 4, level: '无抑郁', color: '#10b981', description: '您的情绪状态良好，没有明显的抑郁症状。继续保持积极的生活方式！', suggestions: ['保持规律的运动习惯', '维持良好的社交关系', '培养兴趣爱好', '保证充足睡眠'] },
    { minScore: 5, maxScore: 9, level: '轻度抑郁', color: '#f59e0b', description: '您可能有轻微的抑郁症状，建议关注自己的情绪变化。', suggestions: ['尝试放松训练或冥想', '与信任的朋友或家人倾诉', '保持适度的户外活动', '记录情绪日记'] },
    { minScore: 10, maxScore: 14, level: '中度抑郁', color: '#f97316', description: '您有中等程度的抑郁症状，建议寻求专业心理咨询。', suggestions: ['预约心理咨询师', '学习压力管理技巧', '建立规律的生活作息', '考虑寻求医生的专业建议'] },
    { minScore: 15, maxScore: 19, level: '中重度抑郁', color: '#ef4444', description: '您有较明显的抑郁症状，强烈建议寻求专业帮助。', suggestions: ['尽快咨询心理医生', '告知信任的人您的状况', '避免独自承受压力', '拨打心理援助热线'] },
    { minScore: 20, maxScore: 27, level: '重度抑郁', color: '#dc2626', description: '您有严重的抑郁症状，请立即寻求专业医疗帮助。', suggestions: ['立即就医寻求专业治疗', '告知家人或朋友您的状况', '拨打24小时心理危机热线', '不要独自面对，寻求帮助是勇敢的表现'] },
  ],
  interpretations: [
    { dimension: '情绪状态', description: '评估情绪低落、兴趣减退等核心症状' },
    { dimension: '认知功能', description: '评估注意力、决策能力等认知表现' },
    { dimension: '躯体症状', description: '评估睡眠、食欲、精力等身体表现' },
  ],
};

// GAD-7 焦虑量表
export const gad7Scale: Scale = {
  id: 'gad7',
  name: 'GAD-7 焦虑测评',
  description: 'GAD-7是广泛性焦虑障碍的筛查工具，包含7个条目，用于评估焦虑症状的严重程度。',
  shortDescription: '快速筛查焦虑症状，7题专业评估',
  image: '/images/scale-gad7.jpg',
  totalQuestions: 7,
  questions: [
    { id: 1, text: '感觉紧张、焦虑或急切', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 2, text: '不能停止或控制担忧', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 3, text: '对各种事情担忧过多', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 4, text: '很难放松下来', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 5, text: '烦躁不安，坐立不宁', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 6, text: '变得容易烦恼或易怒', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
    { id: 7, text: '感到似乎有可怕的事要发生', options: [{ value: 0, label: '完全不会' }, { value: 1, label: '好几天' }, { value: 2, label: '一半以上的天数' }, { value: 3, label: '几乎每天' }] },
  ],
  scoringRules: [
    { minScore: 0, maxScore: 4, level: '无焦虑', color: '#10b981', description: '您的焦虑水平正常，保持良好的心理状态！', suggestions: ['继续保持当前的生活状态', '定期进行自我心理评估', '培养放松的习惯'] },
    { minScore: 5, maxScore: 9, level: '轻度焦虑', color: '#f59e0b', description: '您有轻微的焦虑症状，可以尝试一些放松技巧。', suggestions: ['学习深呼吸技巧', '尝试渐进式肌肉放松', '保持规律的运动', '减少咖啡因摄入'] },
    { minScore: 10, maxScore: 14, level: '中度焦虑', color: '#f97316', description: '您有中等程度的焦虑症状，建议寻求专业帮助。', suggestions: ['预约心理咨询师', '学习正念冥想', '调整生活节奏', '考虑认知行为疗法'] },
    { minScore: 15, maxScore: 21, level: '重度焦虑', color: '#ef4444', description: '您有较严重的焦虑症状，强烈建议寻求专业治疗。', suggestions: ['尽快咨询心理医生', '学习焦虑管理技巧', '告知家人您的状况', '考虑药物治疗'] },
  ],
  interpretations: [
    { dimension: '心理焦虑', description: '评估内心的紧张、担忧感受' },
    { dimension: '躯体焦虑', description: '评估身体的紧张、不安表现' },
    { dimension: '认知担忧', description: '评估过度思考、难以控制的担忧' },
  ],
};

// 睡眠质量量表
export const sleepScale: Scale = {
  id: 'sleep',
  name: '睡眠质量评估',
  description: '评估您过去一个月的睡眠质量，包括入睡困难、睡眠维持、早醒等多个维度。',
  shortDescription: '全面评估睡眠质量，改善睡眠健康',
  image: '/images/scale-sleep.jpg',
  totalQuestions: 8,
  questions: [
    { id: 1, text: '入睡需要多长时间？', options: [{ value: 0, label: '15分钟以内' }, { value: 1, label: '16-30分钟' }, { value: 2, label: '31-60分钟' }, { value: 3, label: '超过60分钟' }] },
    { id: 2, text: '夜间醒来的频率？', options: [{ value: 0, label: '从不醒来' }, { value: 1, label: '偶尔醒来1次' }, { value: 2, label: '经常醒来2-3次' }, { value: 3, label: '频繁醒来超过3次' }] },
    { id: 3, text: '早上醒来的时间？', options: [{ value: 0, label: '按计划时间醒来' }, { value: 1, label: '比计划早15-30分钟' }, { value: 2, label: '比计划早31-60分钟' }, { value: 3, label: '比计划早超过60分钟' }] },
    { id: 4, text: '总睡眠时间？', options: [{ value: 0, label: '7-9小时' }, { value: 1, label: '6-7小时' }, { value: 2, label: '5-6小时' }, { value: 3, label: '少于5小时' }] },
    { id: 5, text: '睡眠质量的总体评价？', options: [{ value: 0, label: '很好' }, { value: 1, label: '较好' }, { value: 2, label: '一般' }, { value: 3, label: '很差' }] },
    { id: 6, text: '白天感到困倦的程度？', options: [{ value: 0, label: '从不困倦' }, { value: 1, label: '偶尔困倦' }, { value: 2, label: '经常困倦' }, { value: 3, label: '非常困倦影响生活' }] },
    { id: 7, text: '睡眠问题影响日常生活的程度？', options: [{ value: 0, label: '没有影响' }, { value: 1, label: '轻微影响' }, { value: 2, label: '中度影响' }, { value: 3, label: '严重影响' }] },
    { id: 8, text: '是否需要助眠药物？', options: [{ value: 0, label: '从不使用' }, { value: 1, label: '偶尔使用' }, { value: 2, label: '经常使用' }, { value: 3, label: '每晚都需要' }] },
  ],
  scoringRules: [
    { minScore: 0, maxScore: 5, level: '睡眠良好', color: '#10b981', description: '您的睡眠质量良好，继续保持健康的睡眠习惯！', suggestions: ['保持规律的作息时间', '创造良好的睡眠环境', '避免睡前使用电子设备'] },
    { minScore: 6, maxScore: 11, level: '轻度睡眠问题', color: '#f59e0b', description: '您有轻微的睡眠问题，可以尝试改善睡眠卫生。', suggestions: ['建立睡前放松仪式', '减少晚间咖啡因摄入', '保持卧室凉爽安静', '尝试睡前冥想'] },
    { minScore: 12, maxScore: 17, level: '中度睡眠问题', color: '#f97316', description: '您有中等程度的睡眠问题，建议寻求专业帮助。', suggestions: ['咨询睡眠专科医生', '进行睡眠日记记录', '考虑认知行为疗法治疗失眠', '评估是否有睡眠呼吸暂停'] },
    { minScore: 18, maxScore: 24, level: '严重睡眠问题', color: '#ef4444', description: '您有严重的睡眠问题，强烈建议尽快就医。', suggestions: ['尽快就医进行睡眠评估', '进行多导睡眠监测', '排除潜在的睡眠障碍', '遵医嘱进行治疗'] },
  ],
  interpretations: [
    { dimension: '入睡困难', description: '评估入睡所需时间和困难程度' },
    { dimension: '睡眠维持', description: '评估夜间醒来和睡眠连续性' },
    { dimension: '日间功能', description: '评估睡眠对白天功能的影响' },
  ],
};

// MBTI 性格测评
export const mbtiScale: Scale = {
  id: 'mbti',
  name: 'MBTI 性格测评',
  description: 'MBTI是经典的性格类型测评工具，帮助您了解自己的性格偏好和优势。',
  shortDescription: '探索性格类型，发现自我优势',
  image: '/images/scale-mbti.jpg',
  totalQuestions: 12,
  questions: [
    { id: 1, text: '在社交场合中，你通常：', options: [{ value: 0, label: '主动与人交流，享受社交' }, { value: 1, label: '与熟悉的人交流较多' }, { value: 2, label: '倾向于观察，偶尔参与' }, { value: 3, label: '感到疲惫，更喜欢独处' }] },
    { id: 2, text: '你更关注：', options: [{ value: 0, label: '具体的事实和细节' }, { value: 1, label: '实际的经验和观察' }, { value: 2, label: '可能性和潜在意义' }, { value: 3, label: '整体模式和未来愿景' }] },
    { id: 3, text: '做决定时，你更依赖：', options: [{ value: 0, label: '逻辑分析和客观标准' }, { value: 1, label: '公平和理性的考量' }, { value: 2, label: '个人价值观和感受' }, { value: 3, label: '对他人的影响和和谐' }] },
    { id: 4, text: '你的生活方式更倾向于：', options: [{ value: 0, label: '有计划、有条理、按时完成' }, { value: 1, label: '喜欢一定的结构和安排' }, { value: 2, label: '灵活应变，保持开放' }, { value: 3, label: '随性而为，适应变化' }] },
    { id: 5, text: '在团队中，你通常：', options: [{ value: 0, label: '主动领导和组织' }, { value: 1, label: '积极参与讨论' }, { value: 2, label: '提供创意和想法' }, { value: 3, label: '支持他人，维护和谐' }] },
    { id: 6, text: '面对压力时，你：', options: [{ value: 0, label: '分析问题，寻找解决方案' }, { value: 1, label: '制定计划，逐步执行' }, { value: 2, label: '寻求情感支持' }, { value: 3, label: '需要时间独处恢复' }] },
    { id: 7, text: '你更喜欢的工作环境是：', options: [{ value: 0, label: '安静、独立的空间' }, { value: 1, label: '小团队协作' }, { value: 2, label: '充满活力的开放空间' }, { value: 3, label: '能够自由走动和交流' }] },
    { id: 8, text: '学习新事物时，你更喜欢：', options: [{ value: 0, label: '按部就班，系统学习' }, { value: 1, label: '有指导的实践练习' }, { value: 2, label: '探索不同的方法' }, { value: 3, label: '通过试错学习' }] },
    { id: 9, text: '在表达想法时，你：', options: [{ value: 0, label: '直接、简洁、切中要点' }, { value: 1, label: '清晰、有条理' }, { value: 2, label: '富有创意和想象力' }, { value: 3, label: '考虑他人感受，委婉表达' }] },
    { id: 10, text: '你对变化的看法是：', options: [{ value: 0, label: '需要充分准备和计划' }, { value: 1, label: '谨慎评估后再接受' }, { value: 2, label: '欢迎新机会和挑战' }, { value: 3, label: '兴奋于变化和可能性' }] },
    { id: 11, text: '空闲时间，你更喜欢：', options: [{ value: 0, label: '阅读、思考、独处' }, { value: 1, label: '与少数亲密朋友相聚' }, { value: 2, label: '参加社交活动' }, { value: 3, label: '探索新地方和新体验' }] },
    { id: 12, text: '你认为更重要的是：', options: [{ value: 0, label: '真理和知识' }, { value: 1, label: '能力和成就' }, { value: 2, label: '人际关系和和谐' }, { value: 3, label: '创造力和自我表达' }] },
  ],
  scoringRules: [
    { minScore: 0, maxScore: 12, level: '分析型 (ISTJ/INTJ)', color: '#3b82f6', description: '您倾向于理性分析、注重细节、喜欢独立工作。', suggestions: ['发挥逻辑思维优势', '培养人际交往技能', '尝试更开放地表达情感', '保持工作与生活的平衡'] },
    { minScore: 13, maxScore: 24, level: '外交型 (ENFJ/INFJ)', color: '#8b5cf6', description: '您关注他人感受、富有同理心、追求和谐。', suggestions: ['发挥沟通和协调能力', '学会设定个人边界', '照顾好自己的需求', '发展批判性思维'] },
    { minScore: 25, maxScore: 36, level: '探险型 (ESTP/ESFP)', color: '#f59e0b', description: '您充满活力、喜欢行动、适应能力强。', suggestions: ['利用行动力实现目标', '培养长期规划能力', '学会耐心和专注', '建立稳定的人际关系'] },
  ],
  interpretations: [
    { dimension: '能量来源', description: '外向(E) vs 内向(I) - 从哪里获得能量' },
    { dimension: '信息获取', description: '感觉(S) vs 直觉(N) - 如何收集信息' },
    { dimension: '决策方式', description: '思考(T) vs 情感(F) - 如何做决定' },
    { dimension: '生活方式', description: '判断(J) vs 知觉(P) - 如何组织生活' },
  ],
};

// 压力评估量表
export const stressScale: Scale = {
  id: 'stress',
  name: '压力感知量表',
  description: '评估您在过去一个月中感受到的压力水平，帮助您了解自己的压力源和应对能力。',
  shortDescription: '评估压力水平，学会压力管理',
  image: '/images/scale-stress.jpg',
  totalQuestions: 10,
  questions: [
    { id: 1, text: '因为发生意想不到的事情而感到心烦意乱', options: [{ value: 0, label: '从不' }, { value: 1, label: '几乎不' }, { value: 2, label: '有时' }, { value: 3, label: '经常' }, { value: 4, label: '总是' }] },
    { id: 2, text: '感觉无法掌控生活中重要的事情', options: [{ value: 0, label: '从不' }, { value: 1, label: '几乎不' }, { value: 2, label: '有时' }, { value: 3, label: '经常' }, { value: 4, label: '总是' }] },
    { id: 3, text: '感到紧张和压力', options: [{ value: 0, label: '从不' }, { value: 1, label: '几乎不' }, { value: 2, label: '有时' }, { value: 3, label: '经常' }, { value: 4, label: '总是' }] },
    { id: 4, text: '成功处理了生活中的烦恼', options: [{ value: 4, label: '从不' }, { value: 3, label: '几乎不' }, { value: 2, label: '有时' }, { value: 1, label: '经常' }, { value: 0, label: '总是' }] },
    { id: 5, text: '感到事情都在自己的掌控中', options: [{ value: 4, label: '从不' }, { value: 3, label: '几乎不' }, { value: 2, label: '有时' }, { value: 1, label: '经常' }, { value: 0, label: '总是' }] },
    { id: 6, text: '感到无法应对所有必须做的事情', options: [{ value: 0, label: '从不' }, { value: 1, label: '几乎不' }, { value: 2, label: '有时' }, { value: 3, label: '经常' }, { value: 4, label: '总是' }] },
    { id: 7, text: '能够控制生活中的愤怒情绪', options: [{ value: 4, label: '从不' }, { value: 3, label: '几乎不' }, { value: 2, label: '有时' }, { value: 1, label: '经常' }, { value: 0, label: '总是' }] },
    { id: 8, text: '感到问题堆积如山，无法克服', options: [{ value: 0, label: '从不' }, { value: 1, label: '几乎不' }, { value: 2, label: '有时' }, { value: 3, label: '经常' }, { value: 4, label: '总是' }] },
    { id: 9, text: '感到事情都在按照自己的意愿发展', options: [{ value: 4, label: '从不' }, { value: 3, label: '几乎不' }, { value: 2, label: '有时' }, { value: 1, label: '经常' }, { value: 0, label: '总是' }] },
    { id: 10, text: '感到无法应对必须做的事情', options: [{ value: 0, label: '从不' }, { value: 1, label: '几乎不' }, { value: 2, label: '有时' }, { value: 3, label: '经常' }, { value: 4, label: '总是' }] },
  ],
  scoringRules: [
    { minScore: 0, maxScore: 13, level: '低压力', color: '#10b981', description: '您的压力水平较低，能够很好地应对生活中的挑战。', suggestions: ['继续保持当前的生活方式', '定期进行自我评估', '培养积极的应对策略'] },
    { minScore: 14, maxScore: 26, level: '中等压力', color: '#f59e0b', description: '您有中等程度的压力，建议学习压力管理技巧。', suggestions: ['学习时间管理和优先级排序', '练习放松技巧如深呼吸', '保持规律的运动习惯', '寻求社会支持'] },
    { minScore: 27, maxScore: 40, level: '高压力', color: '#ef4444', description: '您的压力水平较高，强烈建议采取措施降低压力。', suggestions: ['寻求专业心理咨询', '重新评估生活优先级', '学习正念冥想', '考虑调整工作/学习负荷'] },
  ],
  interpretations: [
    { dimension: '不可控感', description: '评估对生活事件缺乏控制的感觉' },
    { dimension: '应对能力', description: '评估处理生活压力的能力' },
    { dimension: '情绪反应', description: '评估对压力的情绪反应强度' },
  ],
};

// 情绪调节量表
export const emotionScale: Scale = {
  id: 'emotion',
  name: '情绪调节能力评估',
  description: '评估您识别、理解和管理情绪的能力，帮助您提升情绪智力。',
  shortDescription: '了解情绪管理能力，提升情商',
  image: '/images/scale-emotion.jpg',
  totalQuestions: 10,
  questions: [
    { id: 1, text: '当感到难过时，我能清楚地知道自己为什么会这样', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 2, text: '我能够通过改变想法来改变自己的情绪', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 3, text: '当情绪激动时，我知道如何让自己冷静下来', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 4, text: '我能够识别他人的情绪状态', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 5, text: '我倾向于压抑负面情绪，不表达出来', options: [{ value: 5, label: '完全不同意' }, { value: 4, label: '不太同意' }, { value: 3, label: '一般' }, { value: 2, label: '比较同意' }, { value: 1, label: '完全同意' }] },
    { id: 6, text: '我能够通过运动或其他活动来调节情绪', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 7, text: '当遇到困难时，我能够保持乐观的态度', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 8, text: '我能够接受自己的情绪，不评判它们', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 9, text: '我能够适当地表达自己的情绪', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 10, text: '情绪波动会影响我的日常生活', options: [{ value: 5, label: '完全不同意' }, { value: 4, label: '不太同意' }, { value: 3, label: '一般' }, { value: 2, label: '比较同意' }, { value: 1, label: '完全同意' }] },
  ],
  scoringRules: [
    { minScore: 10, maxScore: 25, level: '需提升', color: '#f97316', description: '您的情绪调节能力有待提升，建议学习情绪管理技巧。', suggestions: ['学习情绪识别和命名', '练习正念冥想提升觉察', '学习认知重构技巧', '寻求心理咨询师帮助'] },
    { minScore: 26, maxScore: 35, level: '良好', color: '#f59e0b', description: '您有基本的情绪调节能力，还有提升空间。', suggestions: ['继续练习情绪调节技巧', '学习更高级的应对策略', '培养情绪表达的渠道', '建立支持系统'] },
    { minScore: 36, maxScore: 50, level: '优秀', color: '#10b981', description: '您有很强的情绪调节能力，能够很好地管理自己的情绪。', suggestions: ['保持当前的情绪管理习惯', '帮助他人提升情绪智力', '继续深化自我觉察', '分享您的经验和技巧'] },
  ],
  interpretations: [
    { dimension: '情绪觉察', description: '评估识别和理解自己情绪的能力' },
    { dimension: '情绪调节', description: '评估管理和改变情绪反应的能力' },
    { dimension: '情绪表达', description: '评估适当表达情绪的能力' },
  ],
};

// 人际关系量表
export const relationshipScale: Scale = {
  id: 'relationship',
  name: '人际关系满意度评估',
  description: '评估您在亲密关系、家庭关系、友谊和工作关系中的满意度和质量。',
  shortDescription: '评估人际关系质量，改善社交健康',
  image: '/images/scale-relationship.jpg',
  totalQuestions: 10,
  questions: [
    { id: 1, text: '我感到自己被家人理解和支持', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 2, text: '我有可以倾诉心事的亲密朋友', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 3, text: '我在社交场合感到自在和舒适', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 4, text: '我能够与他人建立深层次的联系', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 5, text: '我在人际关系中感到被尊重', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 6, text: '我能够有效地处理人际冲突', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 7, text: '我感到孤独或被孤立', options: [{ value: 5, label: '完全不同意' }, { value: 4, label: '不太同意' }, { value: 3, label: '一般' }, { value: 2, label: '比较同意' }, { value: 1, label: '完全同意' }] },
    { id: 8, text: '我在工作/学习中的人际关系良好', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 9, text: '我能够向他人寻求帮助', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
    { id: 10, text: '我对自己的人际关系总体满意', options: [{ value: 1, label: '完全不同意' }, { value: 2, label: '不太同意' }, { value: 3, label: '一般' }, { value: 4, label: '比较同意' }, { value: 5, label: '完全同意' }] },
  ],
  scoringRules: [
    { minScore: 10, maxScore: 25, level: '需改善', color: '#ef4444', description: '您的人际关系满意度较低，建议积极改善社交状况。', suggestions: ['主动与家人朋友沟通', '参加社交活动扩大圈子', '学习人际沟通技巧', '考虑寻求心理咨询'] },
    { minScore: 26, maxScore: 35, level: '一般', color: '#f59e0b', description: '您的人际关系尚可，但还有提升空间。', suggestions: ['深化现有关系', '学习冲突解决技巧', '培养倾听能力', '主动表达关心'] },
    { minScore: 36, maxScore: 50, level: '良好', color: '#10b981', description: '您的人际关系质量良好，拥有健康的社交网络。', suggestions: ['继续保持良好关系', '成为他人的支持者', '分享您的社交经验', '帮助改善他人关系'] },
  ],
  interpretations: [
    { dimension: '亲密关系', description: '评估与家人伴侣的亲密程度' },
    { dimension: '友谊质量', description: '评估朋友关系的深度和支持度' },
    { dimension: '社交能力', description: '评估建立和维护关系的能力' },
  ],
};

// 所有量表
export const allScales: Scale[] = [phq9Scale, gad7Scale, sleepScale, mbtiScale, stressScale, emotionScale, relationshipScale];

// 干预资源
export const interventionResources: InterventionResource[] = [
  { id: 'breathing-4-7-8', type: 'breathing', title: '4-7-8 呼吸法', description: '吸气4秒，屏息7秒，呼气8秒，帮助快速放松身心', duration: '5分钟', icon: 'wind', content: '找一个舒适的姿势坐下或躺下。用鼻子深吸气4秒，屏住呼吸7秒，然后用嘴缓慢呼气8秒。重复这个循环4-6次。' },
  { id: 'breathing-box', type: 'breathing', title: '盒式呼吸', description: '吸气-屏息-呼气-屏息，各4秒，平衡神经系统', duration: '5分钟', icon: 'square', content: '吸气4秒，屏息4秒，呼气4秒，再次屏息4秒。想象画一个正方形，每个边代表一个阶段。' },
  { id: 'breathing-coherent', type: 'breathing', title: '共振呼吸', description: '每分钟6次呼吸，达到心率变异性最佳状态', duration: '10分钟', icon: 'activity', content: '吸气5秒，呼气5秒，保持每分钟6次的节奏。这种呼吸频率能够优化自主神经系统的平衡。' },
  { id: 'meditation-body-scan', type: 'meditation', title: '身体扫描冥想', description: '逐步关注身体各部位，释放紧张，提升觉察', duration: '15分钟', icon: 'scan', content: '从脚趾开始，逐步将注意力移动到身体的每个部位，观察感受而不评判，释放紧张。' },
  { id: 'meditation-mindfulness', type: 'meditation', title: '正念冥想', description: '专注当下，观察呼吸和思绪，培养内心平静', duration: '10分钟', icon: 'brain', content: '专注于呼吸的自然流动。当思绪飘走时，温和地将注意力带回呼吸。不评判，只是观察。' },
  { id: 'meditation-loving-kindness', type: 'meditation', title: '慈心冥想', description: '培养对自己和他人的善意与 compassion', duration: '15分钟', icon: 'heart', content: '默念祝福语句，先从自己开始，然后扩展到亲人、朋友、陌生人，最后到所有人。' },
  { id: 'meditation-visualization', type: 'meditation', title: '引导式想象', description: '通过想象平静的场景达到深度放松', duration: '12分钟', icon: 'image', content: '闭上眼睛，想象一个让你感到平静和安全的地方，调动所有感官去体验这个场景。' },
  { id: 'music-nature', type: 'music', title: '自然音疗', description: '雨声、海浪、森林声，帮助放松和入睡', duration: '30分钟', icon: 'music', content: '播放自然声音，闭上眼睛，想象自己身处大自然中。' },
  { id: 'music-binaural', type: 'music', title: '双耳节拍', description: '特定频率的声音帮助大脑进入放松状态', duration: '20分钟', icon: 'headphones', content: '使用耳机收听，左右耳接收略微不同的频率，产生第三种音调，帮助大脑同步。' },
  { id: 'cbt-thought-record', type: 'cbt', title: '思维记录表', description: '识别和挑战负面思维模式', duration: '15分钟', icon: 'file-text', content: '记录引发情绪的事件、自动化的负面想法、证据分析、替代性想法，以及情绪变化。' },
  { id: 'cbt-worry-time', type: 'cbt', title: '担忧时间技术', description: '设定专门的担忧时间，减少全天焦虑', duration: '20分钟', icon: 'clock', content: '每天设定15-20分钟的担忧时间，其他时间出现担忧时记下来，留到担忧时间再处理。' },
  { id: 'pmr-progressive', type: 'pmr', title: '渐进式肌肉放松', description: '系统性地紧张和放松各组肌肉', duration: '20分钟', icon: 'activity', content: '从脚部开始，依次紧张然后放松身体各部位的肌肉群，感受紧张和放松的区别。' },
  { id: 'hotline-1', type: 'hotline', title: '全国心理援助热线', description: '24小时免费心理咨询服务', contact: '400-161-9995', icon: 'phone' },
  { id: 'hotline-2', type: 'hotline', title: '北京心理危机研究与干预中心', description: '专业心理危机干预服务', contact: '010-82951332', icon: 'phone' },
  { id: 'hotline-3', type: 'hotline', title: '上海市精神卫生中心热线', description: '专业心理健康咨询服务', contact: '021-12320', icon: 'phone' },
  { id: 'hotline-4', type: 'hotline', title: '生命热线', description: '危机干预和情感支持', contact: '400-821-1215', icon: 'phone' },
];

// 社区帖子
export const communityPosts: CommunityPost[] = [
  { id: '1', content: '今天做了PHQ-9测评，发现自己有轻度抑郁症状。原来最近的情绪低落不是矫情，是真的需要关注了。决定开始记录情绪日记，也预约了学校的心理咨询。', anonymous: true, timestamp: Date.now() - 86400000, likes: 23, comments: 5 },
  { id: '2', content: '坚持冥想两周了，睡眠质量明显改善！推荐大家都试试身体扫描冥想，真的很有用。', anonymous: false, nickname: '小太阳', timestamp: Date.now() - 172800000, likes: 45, comments: 12 },
  { id: '3', content: '焦虑的时候做4-7-8呼吸法，真的能让心跳慢下来。感谢这个平台提供的资源。', anonymous: true, timestamp: Date.now() - 259200000, likes: 31, comments: 3 },
  { id: '4', content: '今天第一次尝试写日记，把心里的烦恼都写出来了，感觉轻松了很多。原来表达自己的情绪这么重要。', anonymous: false, nickname: '慢慢变好', timestamp: Date.now() - 345600000, likes: 18, comments: 7 },
  { id: '5', content: '压力评估结果显示高压力，有点意外但也意料之中。工作确实太忙了，需要调整一下节奏。', anonymous: true, timestamp: Date.now() - 432000000, likes: 27, comments: 9 },
];

// 心理健康文章
export const articles: Article[] = [
  { id: '1', title: '认识抑郁症：不只是心情不好', summary: '抑郁症是一种常见的心理疾病，了解其症状和治疗方法对康复至关重要。', content: '抑郁症是一种常见但严重的心理健康问题，它会影响一个人的思维、感受和行为。主要症状包括：持续的情绪低落、对活动失去兴趣、睡眠问题、疲劳和精力不足、注意力难以集中、自我价值感降低。治疗方法包括：心理治疗如认知行为疗法和人际治疗、药物治疗如抗抑郁药物、生活方式改变如运动睡眠饮食、社会支持如家人朋友的理解和支持。如果您或身边的人有抑郁症状，请及时寻求专业帮助。', category: '心理知识', tags: ['抑郁症', '心理健康', '治疗'], image: 'https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=800&h=400&fit=crop', readTime: '5分钟', timestamp: Date.now() - 604800000 },
  { id: '2', title: '焦虑管理：5个实用的应对技巧', summary: '学习有效的焦虑管理技巧，帮助你在压力下保持冷静和专注。', content: '焦虑是现代生活中常见的情绪反应，但过度的焦虑会影响我们的生活质量。以下是5个实用的焦虑管理技巧：1.深呼吸练习：当感到焦虑时，尝试4-7-8呼吸法，吸气4秒，屏息7秒，呼气8秒。2.正念冥想：每天花10-15分钟进行正念练习，专注于当下，不评判自己的思绪。3.认知重构：识别和挑战引发焦虑的负面思维模式，用更理性的想法替代。4.规律运动：运动能够释放内啡肽，自然的快乐激素，有助于缓解焦虑。5.建立支持系统：与信任的人分享你的感受，寻求他们的支持和理解。', category: '应对技巧', tags: ['焦虑', '压力管理', '正念'], image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=400&fit=crop', readTime: '6分钟', timestamp: Date.now() - 1209600000 },
  { id: '3', title: '睡眠卫生的10个黄金法则', summary: '改善睡眠质量，从建立良好的睡眠习惯开始。', content: '良好的睡眠对身心健康至关重要。以下是改善睡眠卫生的10个黄金法则：1.保持规律作息：每天同一时间睡觉和起床，包括周末。2.创造舒适的睡眠环境：保持卧室凉爽、黑暗、安静。3.限制咖啡因摄入：下午2点后避免咖啡、茶等含咖啡因的饮料。4.睡前放松：建立睡前仪式，如阅读、冥想或温水浴。5.避免电子设备：睡前1小时停止使用手机、电脑等电子设备。6.适度运动：规律运动有助于睡眠，但避免睡前3小时内剧烈运动。7.控制饮食：睡前避免大餐，但也不要饿着肚子睡觉。8.限制午睡：如果需要午睡，控制在20-30分钟内。9.管理压力：学习压力管理技巧，避免带着烦恼入睡。10.寻求专业帮助：如果睡眠问题持续，请咨询睡眠专科医生。', category: '睡眠健康', tags: ['睡眠', '健康习惯', '放松'], image: 'https://images.unsplash.com/photo-1515894203077-9cd36032142f?w=800&h=400&fit=crop', readTime: '7分钟', timestamp: Date.now() - 1814400000 },
  { id: '4', title: '正念入门：如何开始你的正念练习', summary: '正念是一种强大的工具，帮助你活在当下，减少压力和焦虑。', content: '正念是一种有意识地、不加评判地关注当下的练习。如何开始正念练习：1.选择安静的环境：找一个不会被打扰的地方，关掉手机通知。2.采取舒适的姿势：可以坐着或躺着，保持脊柱自然挺直。3.专注于呼吸：将注意力集中在呼吸的自然流动上，感受空气进入和离开身体。4.接纳思绪：当思绪飘走时，不要批评自己，温和地将注意力带回呼吸。5.从短时间开始：初学者可以从5分钟开始，逐渐增加到15-20分钟。正念的好处包括：减少压力和焦虑、提高专注力和注意力、改善情绪调节、增强自我觉察、提升整体幸福感。', category: '正念冥想', tags: ['正念', '冥想', '入门指南'], image: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=800&h=400&fit=crop', readTime: '8分钟', timestamp: Date.now() - 2419200000 },
  { id: '5', title: '情绪日记：记录情绪，了解自己', summary: '通过记录情绪日记，你可以更好地理解自己的情绪模式和触发因素。', content: '情绪日记是一种强大的自我觉察工具，帮助你追踪、理解和调节情绪。为什么要写情绪日记：识别情绪模式和触发因素、了解情绪与事件的关联、追踪情绪变化趋势、培养情绪觉察能力、为心理咨询提供参考。如何写情绪日记：1.记录基本信息：日期、时间、地点、事件。2.描述情绪：使用具体的情绪词汇如沮丧、焦虑、兴奋。3.评估强度：用1-10分评估情绪的强烈程度。4.分析触发因素：什么引发了这种情绪，有什么想法。5.记录身体感受：情绪在身体哪里体现，有什么感觉。6.反思应对方式：你是如何应对的，效果如何。7.寻找替代方案：下次可以怎样更好地应对。', category: '自我成长', tags: ['情绪管理', '日记', '自我觉察'], image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&h=400&fit=crop', readTime: '6分钟', timestamp: Date.now() - 3024000000 },
  { id: '6', title: '社交焦虑：如何克服对社交场合的恐惧', summary: '社交焦虑是常见的焦虑障碍，了解它并学习应对策略。', content: '社交焦虑是对社交场合的强烈恐惧，担心被他人负面评价。它会影响工作、学习和人际关系。社交焦虑的常见表现：害怕在公众场合发言、回避社交活动、担心说错话或做错事、身体症状如心跳加速出汗颤抖、过度关注他人的评价。应对策略：1.认知重构：挑战每个人都会评判我这样的想法，寻找证据。2.逐步暴露：从低焦虑的社交情境开始，逐步挑战更高焦虑的情境。3.注意力转移：将注意力从自己身上转移到外部环境和他人身上。4.准备和练习：提前准备话题，练习社交技巧。5.自我同情：对自己友善，接受不完美。6.寻求专业帮助：认知行为疗法对社交焦虑非常有效。', category: '心理知识', tags: ['社交焦虑', '恐惧', '应对策略'], image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop', readTime: '7分钟', timestamp: Date.now() - 3628800000 },
  { id: '7', title: '压力的科学：了解你的身体如何应对压力', summary: '深入了解压力的生理机制，学会科学地管理压力。', content: '压力是人体对外部挑战的自然反应。当我们感知到威胁时，大脑会激活交感神经系统，释放肾上腺素和皮质醇等压力激素。这种反应在原始社会帮助我们应对危险，但在现代社会，长期的压力会对健康造成负面影响。慢性压力会导致免疫系统功能下降、心血管疾病风险增加、消化系统问题、睡眠障碍和心理健康问题。科学的压力管理方法包括：识别压力源、建立健康的应对机制、保持规律的运动习惯、培养社会支持网络、学习放松技巧如深呼吸和冥想、保持工作与生活的平衡。记住，适度的压力是正常的，关键是学会管理压力，而不是完全消除它。', category: '心理知识', tags: ['压力', '生理机制', '健康管理'], image: 'https://images.unsplash.com/photo-1541199249251-f713e61b54bd?w=800&h=400&fit=crop', readTime: '10分钟', timestamp: Date.now() - 4233600000 },
  { id: '8', title: '情绪智力：为什么它比智商更重要', summary: '探索情绪智力的五个维度，学习如何提升你的情商。', content: '情绪智力是指识别、理解和管理自己及他人情绪的能力。研究表明，情商比智商更能预测一个人的成功和幸福。情绪智力包括五个核心维度：自我觉察、自我调节、自我激励、同理心和社交技能。提升情商的方法包括：练习正念冥想以增强自我觉察、学习情绪调节技巧如深呼吸和认知重构、设定有意义的目标来激励自己、主动倾听和培养同理心、学习有效的沟通和冲突解决技巧。高情商的人更容易建立良好的人际关系、在职场中取得成功、保持心理健康。情商是可以通过学习和练习提升的，任何时候开始都不晚。', category: '自我成长', tags: ['情商', '情绪智力', '人际关系'], image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=400&fit=crop', readTime: '12分钟', timestamp: Date.now() - 4838400000 },
  { id: '9', title: '认知行为疗法：改变思维，改变生活', summary: '了解CBT的基本原理，学习如何应用它来应对负面情绪。', content: '认知行为疗法是一种有效的心理治疗方法，基于一个核心观点：我们的想法、情绪和行为是相互关联的。负面思维模式会导致负面情绪和不良行为，而CBT帮助我们识别和改变这些模式。CBT的基本步骤包括：识别负面自动思维、挑战这些思维的有效性、用更平衡的想法替代负面思维、通过行为实验验证新的思维方式。常见的认知扭曲包括：全或无思维、过度概括、灾难化、情绪化推理、应该陈述等。学习识别这些扭曲并挑战它们，可以显著改善情绪状态。CBT技术可以自学应用，但对于严重的心理问题，建议寻求专业治疗师的帮助。', category: '应对技巧', tags: ['CBT', '认知行为疗法', '思维改变'], image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop', readTime: '15分钟', timestamp: Date.now() - 5443200000 },
  { id: '10', title: '自我关怀：学会善待自己', summary: '为什么对自己友善如此重要，以及如何培养自我关怀的能力。', content: '自我关怀是指以善意和理解对待自己，尤其是在面对困难和失败时。研究表明，自我关怀与更好的心理健康、更高的生活满意度和更强的抗压能力相关。自我关怀包括三个核心要素：自我善待、共同人性和正念。自我善待意味着像对待好朋友一样对待自己，而不是严厉批评。共同人性是认识到每个人都会犯错和经历困难，你并不孤单。正念是以平衡的方式看待自己的痛苦，不过度认同也不压抑。培养自我关怀的方法包括：写一封给自己的善意信件、练习自我关怀冥想、在日常生活中对自己说话更友善、允许自己休息和放松。记住，自我关怀不是自私，而是维持长期健康和幸福的基础。', category: '自我成长', tags: ['自我关怀', '自我接纳', '心理健康'], image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=400&fit=crop', readTime: '11分钟', timestamp: Date.now() - 6048000000 },
  { id: '11', title: '建立健康的人际关系：沟通的艺术', summary: '学习有效沟通技巧，建立更深层次的人际连接。', content: '健康的人际关系是心理健康的重要支柱。有效沟通是建立和维护良好关系的关键。积极倾听是沟通的基础，这意味着全神贯注地听对方说话，不打断，不急于给出建议，而是尝试理解对方的感受和需求。非暴力沟通是一种强大的沟通框架，包括四个步骤：观察、感受、需求和请求。表达自己的感受时使用我陈述句，而不是指责对方。例如说：当你迟到时，我感到担心，因为我需要知道你是安全的，下次如果你会迟到，可以提前告诉我吗？而不是说：你总是迟到，你太自私了。其他重要的沟通技巧包括：保持眼神接触、注意肢体语言、确认对方的感受、寻求共识而不是争论对错。记住，良好的关系需要双方的努力和持续的沟通。', category: '人际关系', tags: ['沟通', '人际关系', '社交技能'], image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop', readTime: '14分钟', timestamp: Date.now() - 6652800000 },
  { id: '12', title: '运动与心理健康：身体活动如何改善情绪', summary: '探索运动对心理健康的益处，以及如何建立可持续的运动习惯。', content: '运动是改善心理健康的最有效方法之一。研究表明，规律的身体活动可以减轻抑郁和焦虑症状、提高自尊、改善睡眠质量、增强认知功能。运动改善心理健康的机制包括：释放内啡肽等让人感觉良好的化学物质、减少压力激素如皮质醇的水平、改善大脑的神经可塑性、提供社交机会和成就感。不同类型的运动有不同的心理益处：有氧运动如跑步和游泳可以快速改善情绪、力量训练可以增强自信、瑜伽和太极结合了身体运动和正念、团队运动提供社交支持。建立运动习惯的关键是：选择你喜欢的活动、从小的可实现的目标开始、将运动安排到日程中、找到运动伙伴或加入团体、对自己有耐心。即使是每天10分钟的散步也能带来显著的心理健康益处。', category: '健康习惯', tags: ['运动', '身体健康', '情绪改善'], image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=400&fit=crop', readTime: '13分钟', timestamp: Date.now() - 7257600000 },
];

// 成就系统
export const achievements: Achievement[] = [
  { id: 'first-test', title: '初次探索', description: '完成第一次心理测评', icon: 'clipboard-check', condition: '完成1次测评', unlocked: false },
  { id: 'test-master', title: '测评达人', description: '完成5次心理测评', icon: 'award', condition: '完成5次测评', unlocked: false },
  { id: 'test-expert', title: '测评专家', description: '完成10次心理测评', icon: 'trophy', condition: '完成10次测评', unlocked: false },
  { id: 'mood-logger', title: '情绪记录者', description: '连续7天记录心情', icon: 'calendar-check', condition: '连续记录7天', unlocked: false },
  { id: 'mood-master', title: '情绪大师', description: '连续30天记录心情', icon: 'calendar-check', condition: '连续记录30天', unlocked: false },
  { id: 'meditation-starter', title: '冥想初学者', description: '完成第一次冥想练习', icon: 'brain', condition: '冥想1分钟', unlocked: false },
  { id: 'meditation-master', title: '冥想大师', description: '累计冥想30分钟', icon: 'sparkles', condition: '冥想30分钟', unlocked: false },
  { id: 'meditation-guru', title: '冥想 guru', description: '累计冥想2小时', icon: 'sparkles', condition: '冥想120分钟', unlocked: false },
  { id: 'community-participant', title: '社区参与者', description: '在社区发布第一条动态', icon: 'message-circle', condition: '发布1条动态', unlocked: false },
  { id: 'knowledge-seeker', title: '知识探索者', description: '阅读3篇心理健康文章', icon: 'book-open', condition: '阅读3篇文章', unlocked: false },
  { id: 'knowledge-master', title: '知识大师', description: '阅读10篇心理健康文章', icon: 'book-open', condition: '阅读10篇文章', unlocked: false },
  { id: 'breathing-expert', title: '呼吸专家', description: '完成3次呼吸练习', icon: 'wind', condition: '完成3次呼吸练习', unlocked: false },
  { id: 'breathing-master', title: '呼吸大师', description: '完成10次呼吸练习', icon: 'wind', condition: '完成10次呼吸练习', unlocked: false },
];

// 情绪类型
export const moodTypes = [
  { value: 'great', label: '很棒', emoji: '😄', color: '#10b981' },
  { value: 'good', label: '不错', emoji: '🙂', color: '#84cc16' },
  { value: 'neutral', label: '一般', emoji: '😐', color: '#eab308' },
  { value: 'bad', label: '不太好', emoji: '😔', color: '#f97316' },
  { value: 'terrible', label: '很糟', emoji: '😢', color: '#ef4444' },
];

// 睡眠改善计划
export const sleepPlan = {
  title: '21天睡眠改善计划',
  description: '通过科学的睡眠卫生方法，在21天内改善您的睡眠质量',
  duration: '21天',
  days: [
    { day: 1, title: '建立规律作息', tasks: ['固定睡觉和起床时间', '设置睡前提醒', '记录当前睡眠状况'] },
    { day: 2, title: '优化睡眠环境', tasks: ['调整卧室温度', '使用遮光窗帘', '减少噪音干扰'] },
    { day: 3, title: '睡前放松仪式', tasks: ['睡前1小时停止使用电子设备', '尝试温水浴', '进行轻度拉伸'] },
    { day: 4, title: '呼吸练习', tasks: ['睡前进行4-7-8呼吸练习', '练习腹式呼吸', '记录放松效果'] },
    { day: 5, title: '正念冥想', tasks: ['睡前进行10分钟身体扫描', '练习正念呼吸', '观察思绪但不跟随'] },
    { day: 6, title: '管理咖啡因', tasks: ['下午2点后不喝咖啡', '减少茶和巧克力摄入', '选择无咖啡因饮品'] },
    { day: 7, title: '第一周回顾', tasks: ['回顾本周睡眠日记', '评估改善效果', '调整不适合的方法'] },
    { day: 8, title: '控制午睡', tasks: ['限制午睡在20-30分钟', '避免下午3点后午睡', '记录午睡对夜间睡眠的影响'] },
    { day: 9, title: '晚餐管理', tasks: ['睡前3小时不进食大餐', '避免辛辣食物', '选择轻食作为夜宵'] },
    { day: 10, title: '运动与睡眠', tasks: ['白天进行适度运动', '避免睡前3小时剧烈运动', '记录运动对睡眠的影响'] },
    { day: 11, title: '压力管理', tasks: ['学习压力管理技巧', '睡前写下烦恼', '练习渐进式肌肉放松'] },
    { day: 12, title: '自然音疗', tasks: ['尝试雨声或海浪声', '使用白噪音', '找到最适合自己的声音'] },
    { day: 13, title: '睡前阅读', tasks: ['选择轻松的书籍', '避免刺激性内容', '建立阅读习惯'] },
    { day: 14, title: '第二周回顾', tasks: ['对比两周睡眠数据', '识别有效方法', '继续坚持好习惯'] },
    { day: 15, title: '光照管理', tasks: ['白天多接触自然光', '晚上减少强光', '考虑使用蓝光过滤'] },
    { day: 16, title: '床的功能', tasks: ['床只用于睡觉', '避免在床上工作', '建立床与睡眠的条件反射'] },
    { day: 17, title: '应对失眠', tasks: ['如果20分钟未入睡就起床', '进行放松活动', '有睡意再回床'] },
    { day: 18, title: '睡前饮食', tasks: ['尝试温牛奶', '避免酒精', '适量饮水'] },
    { day: 19, title: '芳香疗法', tasks: ['尝试薰衣草精油', '使用香薰机', '找到喜欢的香味'] },
    { day: 20, title: '整合练习', tasks: ['综合运用所学技巧', '建立完整的睡前仪式', '记录最佳组合'] },
    { day: 21, title: '计划完成', tasks: ['回顾21天变化', '制定长期睡眠计划', '庆祝自己的坚持'] },
  ],
};
