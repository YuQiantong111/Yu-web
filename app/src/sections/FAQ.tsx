import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: '心理测评的结果准确吗？',
    answer:
      '我们的测评工具基于国际标准化量表（如PHQ-9、GAD-7等），这些量表经过大量临床研究验证，具有较高的信度和效度。但请注意，自评量表仅供参考，不能替代专业医生的诊断。如果您有严重的心理困扰，建议寻求专业帮助。',
  },
  {
    question: '我的隐私数据安全吗？',
    answer:
      '绝对安全。所有测评数据仅存储在您的本地设备上，我们不会收集、上传或分享任何个人信息。您可以随时在设置中清除所有数据。我们采用端到端加密技术，确保您的隐私得到最大程度的保护。',
  },
  {
    question: '测评结果会保存多久？',
    answer:
      '测评结果会保存在您的浏览器本地存储中，直到您主动清除。您可以随时查看历史测评记录，追踪自己的心理变化趋势。建议定期（如每月）进行复测，以了解心理状态的变化。',
  },
  {
    question: '如何判断自己是否需要专业帮助？',
    answer:
      '如果您的测评结果显示中重度症状，或者您感到情绪持续低落、焦虑严重影响日常生活、有自伤或自杀的想法，请立即寻求专业帮助。平台会在检测到高风险结果时自动提供心理援助热线信息。',
  },
  {
    question: '放松训练真的有效吗？',
    answer:
      '是的，放松训练（如呼吸练习、正念冥想等）经过大量科学验证，被证明对缓解焦虑、改善睡眠、降低压力有显著效果。建议每天坚持练习10-15分钟，持续2-4周可以看到明显效果。',
  },
  {
    question: '这个平台是免费的吗？',
    answer:
      '是的，心晴驿站的所有基础功能（心理测评、放松训练、社区交流）都是完全免费的。我们致力于让心理健康服务惠及更多人。未来可能会推出一些高级功能，但核心服务将始终保持免费。',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题 */}
        <div className="text-center mb-12 lg:mb-16" data-animate="fade-up">
          <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 rounded-full text-sm font-medium mb-4">
            帮助中心
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            常见问题解答
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            关于心理测评、隐私保护、干预方法的常见问题
          </p>
        </div>

        {/* FAQ 列表 */}
        <div className="space-y-4" data-animate="fade-up">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-sm transition-all duration-300 ${
                openIndex === index ? 'shadow-lg shadow-rose-100' : 'hover:shadow-md'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      openIndex === index ? 'bg-rose-500' : 'bg-rose-100'
                    }`}
                  >
                    <HelpCircle
                      className={`w-5 h-5 ${
                        openIndex === index ? 'text-white' : 'text-rose-500'
                      }`}
                    />
                  </div>
                  <span className="font-semibold text-gray-800 pr-4">{faq.question}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-5 lg:px-6 pb-5 lg:pb-6 pl-16 lg:pl-18">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
