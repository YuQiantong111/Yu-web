import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Settings, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MeditationTimerProps {
  onMeditationComplete: (minutes: number) => void;
  onPageChange?: (page: string) => void;
}

const presetDurations = [
  { label: '5分钟', value: 5 },
  { label: '10分钟', value: 10 },
  { label: '15分钟', value: 15 },
  { label: '20分钟', value: 20 },
  { label: '30分钟', value: 30 },
];

const soundOptions = [
  { id: 'none', name: '无音效', icon: VolumeX },
  { id: 'bell', name: '钟声', icon: Volume2 },
  { id: 'nature', name: '自然', icon: Volume2 },
  { id: 'white', name: '白噪音', icon: Volume2 },
];

// Web Audio API 音频生成器
class AudioGenerator {
  private audioContext: AudioContext | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private gainNode: GainNode | null = null;

  private initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
  }

  // 播放钟声
  playBell() {
    this.initAudioContext();
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    // 铃铛音色：使用正弦波，频率从高频衰减
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(528, this.audioContext.currentTime); // 528Hz - 治愈频率
    oscillator.frequency.exponentialRampToValueAtTime(264, this.audioContext.currentTime + 3);
    
    // 音量包络
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 3);
    
    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 3);
  }

  // 生成噪声缓冲
  private createNoiseBuffer(type: 'white' | 'pink' | 'brown'): AudioBuffer {
    if (!this.audioContext) throw new Error('AudioContext not initialized');
    
    const bufferSize = 2 * this.audioContext.sampleRate;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const output = buffer.getChannelData(0);
    
    if (type === 'white') {
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
    } else if (type === 'pink') {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11;
        b6 = white * 0.115926;
      }
    } else {
      // brown noise (类似雨声/流水)
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      }
    }
    
    return buffer;
  }

  // 播放背景音
  playBackground(type: 'white' | 'nature', volume: number = 0.1) {
    this.initAudioContext();
    if (!this.audioContext) return;

    this.stopBackground();

    const noiseType = type === 'white' ? 'white' : 'brown';
    const buffer = this.createNoiseBuffer(noiseType);
    
    this.noiseNode = this.audioContext.createBufferSource();
    this.noiseNode.buffer = buffer;
    this.noiseNode.loop = true;
    
    this.gainNode = this.audioContext.createGain();
    this.gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
    
    // 添加低通滤波器让声音更柔和
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = type === 'nature' ? 800 : 2000;
    
    this.noiseNode.connect(filter);
    filter.connect(this.gainNode);
    this.gainNode.connect(this.audioContext.destination);
    
    this.noiseNode.start();
  }

  // 停止背景音
  stopBackground() {
    if (this.noiseNode) {
      try {
        this.noiseNode.stop();
      } catch (e) {
        // 忽略已停止的错误
      }
      this.noiseNode = null;
    }
    this.gainNode = null;
  }

  // 淡入背景音
  fadeIn(duration: number = 2) {
    if (this.gainNode && this.audioContext) {
      this.gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      this.gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + duration);
    }
  }

  // 淡出背景音
  fadeOut(duration: number = 2) {
    if (this.gainNode && this.audioContext) {
      this.gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + duration);
    }
  }
}

export function MeditationTimer({ onMeditationComplete, onPageChange }: MeditationTimerProps) {
  const [duration, setDuration] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedSound, setSelectedSound] = useState('bell');
  const [showSettings, setShowSettings] = useState(false);
  const [isPlayingSound, setIsPlayingSound] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  const audioGeneratorRef = useRef<AudioGenerator | null>(null);

  // 初始化音频生成器
  useEffect(() => {
    audioGeneratorRef.current = new AudioGenerator();
    return () => {
      audioGeneratorRef.current?.stopBackground();
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const start = () => {
    setIsRunning(true);
    setIsPaused(false);
    startTimeRef.current = Date.now();
    
    // 播放开始音效和背景音
    if (selectedSound !== 'none') {
      audioGeneratorRef.current?.playBell();
      if (selectedSound === 'white' || selectedSound === 'nature') {
        audioGeneratorRef.current?.playBackground(selectedSound, 0.05);
        audioGeneratorRef.current?.fadeIn(3);
        setIsPlayingSound(true);
      }
    }
    
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          complete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pause = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsPaused(true);
    pausedTimeRef.current = Date.now() - startTimeRef.current;
    
    // 暂停时淡出背景音
    if (isPlayingSound) {
      audioGeneratorRef.current?.fadeOut(1);
    }
  };

  const resume = () => {
    setIsPaused(false);
    startTimeRef.current = Date.now() - pausedTimeRef.current;
    
    // 恢复时淡入背景音
    if (isPlayingSound) {
      audioGeneratorRef.current?.fadeIn(1);
    }
    
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          complete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const reset = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(duration * 60);
    
    // 停止背景音
    audioGeneratorRef.current?.fadeOut(1);
    setTimeout(() => {
      audioGeneratorRef.current?.stopBackground();
      setIsPlayingSound(false);
    }, 1000);
  };

  const complete = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsRunning(false);
    setIsPaused(false);
    const completed = Math.floor((duration * 60 - timeLeft) / 60);
    onMeditationComplete(completed > 0 ? completed : duration);
    
    // 播放结束音效
    if (selectedSound !== 'none') {
      audioGeneratorRef.current?.playBell();
    }
    
    // 停止背景音
    audioGeneratorRef.current?.fadeOut(2);
    setTimeout(() => {
      audioGeneratorRef.current?.stopBackground();
      setIsPlayingSound(false);
    }, 2000);
  }, [duration, timeLeft, selectedSound, onMeditationComplete]);

  const handleDurationChange = (newDuration: number) => {
    setDuration(newDuration);
    setTimeLeft(newDuration * 60);
    setIsRunning(false);
    setIsPaused(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 to-white pt-20 pb-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">正念计时器</h1>
          <p className="text-gray-600">设定时间，专注当下，培养内心的平静</p>
        </div>

        {/* 主计时器 */}
        <div className="bg-white rounded-3xl shadow-xl shadow-violet-100/50 p-8 mb-6">
          {/* 呼吸圆圈 */}
          <div className="flex justify-center mb-8">
            <div
              className={`relative w-64 h-64 rounded-full flex items-center justify-center transition-all duration-1000 ${
                isRunning && !isPaused ? 'animate-pulse' : ''
              }`}
              style={{
                background: isRunning
                  ? 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)'
                  : 'linear-gradient(135deg, #e5e7eb 0%, #f3f4f6 100%)',
              }}
            >
              <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-gray-800">
                  {formatTime(timeLeft)}
                </span>
                <span className="text-gray-400 mt-2">
                  {isRunning
                    ? isPaused
                      ? '已暂停'
                      : '冥想中...'
                    : '准备开始'}
                </span>
              </div>
            </div>
          </div>

          {/* 控制按钮 */}
          <div className="flex justify-center gap-4 mb-6">
            {!isRunning ? (
              <Button
                onClick={start}
                className="w-20 h-20 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white shadow-lg shadow-violet-200"
              >
                <Play className="w-8 h-8 ml-1" />
              </Button>
            ) : (
              <>
                {isPaused ? (
                  <Button
                    onClick={resume}
                    className="w-20 h-20 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white shadow-lg shadow-violet-200"
                  >
                    <Play className="w-8 h-8 ml-1" />
                  </Button>
                ) : (
                  <Button
                    onClick={pause}
                    variant="outline"
                    className="w-20 h-20 rounded-full border-2 border-violet-200 text-violet-600 hover:bg-violet-50"
                  >
                    <Pause className="w-8 h-8" />
                  </Button>
                )}
                <Button
                  onClick={reset}
                  variant="outline"
                  className="w-20 h-20 rounded-full border-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  <RotateCcw className="w-6 h-6" />
                </Button>
              </>
            )}
          </div>

          {/* 时长选择 */}
          {!isRunning && (
            <div className="grid grid-cols-5 gap-2">
              {presetDurations.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => handleDurationChange(preset.value)}
                  className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                    duration === preset.value
                      ? 'bg-violet-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 设置 */}
        <div className="bg-white rounded-2xl shadow-lg shadow-violet-100/30 p-6">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center justify-between w-full"
          >
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-violet-500" />
              <span className="font-medium text-gray-800">设置</span>
            </div>
            <span className="text-gray-400">{showSettings ? '收起' : '展开'}</span>
          </button>

          {showSettings && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-600">冥想音效</p>
                <button
                  onClick={() => {
                    if (selectedSound === 'bell') {
                      audioGeneratorRef.current?.playBell();
                    } else if (selectedSound === 'white' || selectedSound === 'nature') {
                      audioGeneratorRef.current?.playBackground(selectedSound, 0.1);
                      setTimeout(() => {
                        audioGeneratorRef.current?.fadeOut(1);
                        setTimeout(() => {
                          audioGeneratorRef.current?.stopBackground();
                        }, 1000);
                      }, 2000);
                    }
                  }}
                  disabled={selectedSound === 'none' || isRunning}
                  className="text-xs px-3 py-1 bg-violet-100 text-violet-600 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-violet-200 transition-colors"
                >
                  试听
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {soundOptions.map((sound) => (
                  <button
                    key={sound.id}
                    onClick={() => setSelectedSound(sound.id)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                      selectedSound === sound.id
                        ? 'bg-violet-100 text-violet-600'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <sound.icon className="w-5 h-5" />
                    <span className="text-xs">{sound.name}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                {selectedSound === 'bell' && '开始和结束时播放治愈钟声'}
                {selectedSound === 'nature' && '冥想过程中播放舒缓的自然音（雨声/流水）'}
                {selectedSound === 'white' && '冥想过程中播放白噪音帮助专注'}
                {selectedSound === 'none' && '无背景音乐'}
              </p>
            </div>
          )}
        </div>

        {/* 冥想提示 */}
        <div className="mt-6 bg-violet-50 rounded-2xl p-6">
          <h3 className="font-bold text-violet-800 mb-2">冥想小贴士</h3>
          <ul className="text-sm text-violet-700 space-y-1">
            <li>找一个安静、舒适的地方</li>
            <li>采取舒适的坐姿，保持脊柱挺直</li>
            <li>轻轻闭上眼睛，专注于呼吸</li>
            <li>当思绪飘走时，温和地带回注意力</li>
            <li>不要评判自己，保持耐心和善意</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
