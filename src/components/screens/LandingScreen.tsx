import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Lock, User, Activity, Globe, Zap, ChevronRight } from 'lucide-react';
import heroBg from 'figma:asset/21826a53f5b1a941118072322f5205bfdb767b18.png';
import ciLogo from 'figma:asset/f39bad18a38b2a1068c3973f5fa9108587e70753.png';
import { useAuth } from '../../contexts/AuthContext';

interface LandingScreenProps {
  onEnter: () => void;
}

export function LandingScreen({ onEnter }: LandingScreenProps) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { login, user, isLoading: authLoading } = useAuth();

  // 이미 로그인된 경우 자동 진입
  useEffect(() => {
    if (user && !authLoading) {
      onEnter();
    }
  }, [user, authLoading, onEnter]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    try {
      await login(username, password);
      onEnter();
    } catch (error: any) {
      setErrorMessage(error.message || '로그인에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#003087]">
      {/* Background Image with Parallax/Zoom Effect */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#003087]/90 via-[#003087]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#003087] via-transparent to-transparent z-10" />
        <img
          src={heroBg}
          alt="HD Hyundai Shipyard"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Decorative Geometric Shapes (HD Hyundai Brand Identity) */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute top-0 right-0 w-[50%] h-full z-10 pointer-events-none hidden lg:block"
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M100 0 L60 0 L100 40 Z" fill="#00AD1D" className="opacity-90" />
          <path d="M100 40 L60 0 L30 100 L100 100 Z" fill="#008233" className="opacity-80 mix-blend-multiply" />
        </svg>
      </motion.div>

      {/* Header / Nav */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center"
      >

        <div className="text-white/80 text-sm font-light tracking-wider hidden sm:block ml-auto">
          INTEGRATED ENERGY MANAGEMENT SYSTEM
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="relative z-40 h-full flex flex-col justify-center px-8 lg:px-20 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="px-3 py-1 bg-[#00AD1D] text-white text-xs font-bold tracking-widest uppercase rounded-sm">
              Smart Shipyard
            </span>
            <span className="h-px w-12 bg-white/30"></span>
            <span className="text-[#00AD1D] font-medium tracking-wide">ECO-FRIENDLY FUTURE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-8"
          >
            Energy <br />
            Optimization <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AD1D] to-[#4CFF6E]">
              Intelligence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="text-lg text-neutral-300 mb-12 leading-relaxed max-w-lg border-l-2 border-[#00AD1D] pl-6"
          >
            HD현대 조선부문 3사의 에너지 데이터를 통합 분석하여
            최적의 운영 효율과 탄소 배출 저감을 실현하는
            차세대 에너지 관리 플랫폼입니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            {!isLoginOpen ? (
              <button
                onClick={() => setIsLoginOpen(true)}
                className="group relative px-8 py-4 bg-white text-[#003087] font-bold text-lg rounded-none overflow-hidden transition-all hover:pr-12 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-2 group-hover:opacity-0 transition-opacity duration-300">
                  PLATFORM ACCESS
                  <ArrowRight className="w-5 h-5" />
                </span>
                <div className="absolute inset-0 bg-[#00AD1D] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0" />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 text-white">
                  <ChevronRight className="w-6 h-6" />
                </span>
                <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                  PLATFORM ACCESS
                </span>
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl w-full max-w-sm"
              >
                <form
                  onSubmit={handleLogin}
                  className="space-y-4"
                >
                  {errorMessage && (
                    <div className="p-3 bg-red-500/20 border border-red-400/30 rounded-lg text-red-300 text-sm">
                      {errorMessage}
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1.5 uppercase tracking-wider">Email</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input
                        type="email"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-white/30 focus:outline-none focus:bg-black/40 focus:border-[#00AD1D] transition-colors"
                        placeholder="이메일 입력"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1.5 uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-white/30 focus:outline-none focus:bg-black/40 focus:border-[#00AD1D] transition-colors"
                        placeholder="비밀번호"
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#00AD1D] hover:bg-[#008233] text-white font-bold py-3 rounded-lg mt-2 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        로그인 중...
                      </>
                    ) : (
                      <>
                        LOGIN
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-neutral-400 text-center mt-2">
                    Firebase 인증 사용 중
                  </p>
                </form>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Floating Info Cards */}
      <div className="absolute bottom-10 right-10 hidden xl:flex flex-col gap-4 z-40">
        {[
          { icon: Globe, label: "Connected Sites", value: "3 Shipyards" },
          { icon: Zap, label: "Total Energy", value: "14,250 TJ" },
          { icon: Activity, label: "System Status", value: "Optimal" },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2 + index * 0.2, duration: 0.5 }}
            className="bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-lg flex items-center gap-4 w-64 hover:bg-black/60 transition-colors cursor-default group"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#00AD1D] transition-colors">
              <item.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider">{item.label}</div>
              <div className="text-lg font-bold text-white">{item.value}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}