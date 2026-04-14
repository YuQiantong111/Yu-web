import { Heart, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export function Footer({ onPageChange }: FooterProps) {
  const quickLinks = [
    { label: '首页', page: 'home' },
    { label: '心理测评', page: 'scales' },
    { label: '放松训练', page: 'intervention' },
    { label: '社区', page: 'community' },
  ];

  const resources = [
    { label: 'PHQ-9抑郁筛查', page: 'scales' },
    { label: 'GAD-7焦虑测评', page: 'scales' },
    { label: '睡眠质量评估', page: 'scales' },
    { label: 'MBTI性格测评', page: 'scales' },
  ];

  const support = [
    { label: '使用指南', page: 'faq' },
    { label: '隐私政策', page: 'privacy' },
    { label: '用户协议', page: 'terms' },
    { label: '联系我们', page: 'contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* 品牌信息 */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">心晴驿站</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              专业的心理健康服务平台，致力于帮助每个人更好地了解自己，呵护心灵成长。
            </p>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@xinqing.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>400-123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>北京市海淀区</span>
              </div>
            </div>
          </div>

          {/* 快速链接 */}
          <div>
            <h4 className="font-semibold text-white mb-6">快速链接</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => onPageChange(link.page)}
                    className="text-gray-400 hover:text-rose-400 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 测评资源 */}
          <div>
            <h4 className="font-semibold text-white mb-6">测评资源</h4>
            <ul className="space-y-3">
              {resources.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onPageChange(link.page)}
                    className="text-gray-400 hover:text-rose-400 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 帮助支持 */}
          <div>
            <h4 className="font-semibold text-white mb-6">帮助支持</h4>
            <ul className="space-y-3">
              {support.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onPageChange(link.page)}
                    className="text-gray-400 hover:text-rose-400 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 分割线 */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2024 心晴驿站. 保留所有权利.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <button className="hover:text-rose-400 transition-colors">隐私政策</button>
              <button className="hover:text-rose-400 transition-colors">用户协议</button>
              <button className="hover:text-rose-400 transition-colors">Cookie设置</button>
            </div>
          </div>
        </div>
      </div>

      {/* 心理援助热线提示 */}
      <div className="bg-rose-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white text-sm">
            <span className="font-semibold">心理援助热线：</span>
            全国24小时心理援助热线：400-161-9995 | 北京心理危机研究与干预中心：010-82951332
          </p>
        </div>
      </div>
    </footer>
  );
}
