/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Search, 
  Code, 
  Video, 
  BookOpen, 
  MessageSquare, 
  Gamepad2, 
  Languages, 
  PenTool, 
  Image as ImageIcon, 
  Music, 
  Presentation,
  ExternalLink,
  Info,
  X,
  ArrowLeft,
  Sparkles,
  Wallet,
  CheckCircle2
} from 'lucide-react';
import { AI_TOOLS } from './data';
import { Category, AITool } from './types';

type Step = 'welcome' | 'budget' | 'purpose' | 'results';

const BUDGET_OPTIONS = [
  '1-100 TL',
  '100-300 TL',
  '300-400 TL',
  '400-600 TL',
  '600-1000 TL',
  '1000-1500 TL',
  '1500 TL ve üzeri'
];

const PURPOSE_OPTIONS: { id: Category; label: string; icon: any }[] = [
  { id: 'animasyon', label: 'Animasyon', icon: Video },
  { id: 'kodlama', label: 'Kodlama', icon: Code },
  { id: 'araştırma', label: 'Araştırma', icon: BookOpen },
  { id: 'sohbet', label: 'Sohbet', icon: MessageSquare },
  { id: 'eğlence', label: 'Eğlence', icon: Gamepad2 },
  { id: 'çeviri', label: 'Çeviri', icon: Languages },
  { id: 'yazım', label: 'Yazım', icon: PenTool },
  { id: 'görüntü', label: 'Görüntü', icon: ImageIcon },
  { id: 'ses', label: 'Ses/Müzik', icon: Music },
  { id: 'video', label: 'Video', icon: Video },
  { id: 'sunum', label: 'Sunum', icon: Presentation },
];

export default function App () {
  const [step, setStep] = useState<Step>('welcome');
  const [isFree, setIsFree] = useState<boolean | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [purpose, setPurpose] = useState<Category | null>(null);
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);

  const filteredTools = useMemo(() => {
    if (!purpose) return [];
    
    let tools = AI_TOOLS.filter(tool => tool.categories.includes(purpose));
    
    // If user wants free, prioritize those with free versions
    if (isFree) {
      tools = tools.sort((a, b) => (a.isFreeAvailable === b.isFreeAvailable ? 0 : a.isFreeAvailable ? -1 : 1));
    } else {
      // If user is willing to pay, prioritize those with paid versions or "high-end"
      // In our data, we'll just show paid ones first if they have a non-zero price in any version
      tools = tools.sort((a, b) => {
        const aHasPaid = a.versions.some(v => v.price !== '0 TL');
        const bHasPaid = b.versions.some(v => v.price !== '0 TL');
        return (aHasPaid === bHasPaid ? 0 : aHasPaid ? -1 : 1);
      });
    }
    
    return tools;
  }, [purpose, isFree]);

  const handleWelcome = (free: boolean) => {
    setIsFree(free);
    if (free) {
      setStep('purpose');
    } else {
      setStep('budget');
    }
  };

  const handleBudget = (val: string | null) => {
    setBudget(val);
    setStep('purpose');
  };

  const handlePurpose = (val: Category) => {
    setPurpose(val);
    setStep('results');
  };

  const reset = () => {
    setStep('welcome');
    setIsFree(null);
    setBudget(null);
    setPurpose(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-24">
        <AnimatePresence mode="wait">
          {step === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center text-center space-y-12"
            >
              <div className="space-y-4">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-orange-400 text-sm font-medium"
                >
                  <Sparkles size={16} />
                  <span>AI Rehberim'e Hoş Geldiniz</span>
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                  Yapay Zeka Dünyasını <br /> Keşfedin
                </h1>
                <p className="text-lg text-white/60 max-w-xl mx-auto">
                  İhtiyaçlarınıza en uygun yapay zeka aracını bulmak için birkaç kısa soruyu yanıtlayın.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
                <button
                  onClick={() => handleWelcome(true)}
                  className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-orange-500/50 hover:bg-white/10 transition-all text-left overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="text-orange-500" />
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center text-orange-500">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Ücretsiz Kullanım</h3>
                      <p className="text-white/50 text-sm mt-1">Sadece ücretsiz veya deneme sürümü olan araçları görmek istiyorum.</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleWelcome(false)}
                  className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all text-left overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="text-blue-500" />
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500">
                      <Wallet size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Ücretli / Profesyonel</h3>
                      <p className="text-white/50 text-sm mt-1">Bütçem var, en iyi ve profesyonel araçları görmek istiyorum.</p>
                    </div>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {step === 'budget' && (
            <motion.div
              key="budget"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Bütçeniz Nedir?</h2>
                <p className="text-white/60">Size en uygun fiyatlı seçenekleri önceliklendirmemize yardımcı olun. (Zorunlu değildir)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                {BUDGET_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleBudget(opt)}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all text-center font-medium"
                  >
                    {opt}
                  </button>
                ))}
                <button
                  onClick={() => handleBudget(null)}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all text-center font-medium text-white/50 col-span-full"
                >
                  Belirtmek İstemiyorum / Atla
                </button>
              </div>
            </motion.div>
          )}

          {step === 'purpose' && (
            <motion.div
              key="purpose"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Hangi Amaçla Kullanacaksınız?</h2>
                <p className="text-white/60">İlgi alanınıza göre en iyi yapay zekaları listeleyelim.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {PURPOSE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handlePurpose(opt.id)}
                    className="flex flex-col items-center justify-center p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-orange-500/50 hover:bg-white/10 transition-all space-y-4 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/60 group-hover:text-orange-500 group-hover:bg-orange-500/10 transition-colors">
                      <opt.icon size={24} />
                    </div>
                    <span className="font-bold text-sm tracking-wide uppercase">{opt.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-12">
                <div className="space-y-4">
                  <button 
                    onClick={reset}
                    className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
                  >
                    <ArrowLeft size={16} />
                    Geri Dön / Yeniden Başla
                  </button>
                  <h2 className="text-4xl font-bold">
                    {PURPOSE_OPTIONS.find(p => p.id === purpose)?.label} İçin <br />
                    <span className="text-orange-500">Önerilen Araçlar</span>
                  </h2>
                  <p className="text-white/60">
                    {isFree ? 'Ücretsiz seçenekler önceliklendirilmiştir.' : `Bütçenize uygun (${budget || 'Belirtilmedi'}) profesyonel araçlar.`}
                  </p>
                </div>
                <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium">
                  {filteredTools.length} Araç Bulundu
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map((tool, idx) => (
                  <motion.div
                    key={tool.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group relative p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all flex flex-col h-full"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center text-orange-500 font-bold text-xl">
                        {tool.name[0]}
                      </div>
                      {tool.isFreeAvailable && (
                        <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider">
                          Ücretsiz Sürüm Var
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
                    <p className="text-white/50 text-sm line-clamp-2 mb-6 flex-grow">
                      {tool.shortDescription}
                    </p>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedTool(tool)}
                        className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-bold flex items-center justify-center gap-2"
                      >
                        <Info size={16} />
                        Detaylar
                      </button>
                      <a
                        href={tool.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-orange-500 hover:bg-orange-600 transition-all text-white"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedTool && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTool(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#121212] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedTool(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="p-8 md:p-12 space-y-8 overflow-y-auto max-h-[90vh]">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-3xl bg-orange-500/20 flex items-center justify-center text-orange-500 font-bold text-3xl">
                    {selectedTool.name[0]}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{selectedTool.name}</h2>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedTool.categories.map(cat => (
                        <span key={cat} className="text-[10px] uppercase font-bold tracking-widest text-white/30 px-2 py-1 bg-white/5 rounded-md">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-orange-500">Hakkında</h4>
                  <p className="text-white/70 leading-relaxed">
                    {selectedTool.longDescription}
                  </p>
                </div>

                <div className="space-y-6">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-orange-500">Versiyonlar ve Fiyatlandırma</h4>
                  <div className="grid gap-4">
                    {selectedTool.versions.map((v, i) => (
                      <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                        <div className="flex justify-between items-center">
                          <h5 className="text-lg font-bold">{v.name}</h5>
                          <span className="text-orange-400 font-mono font-bold">{v.price}</span>
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {v.features.map((f, fi) => (
                            <li key={fi} className="flex items-center gap-2 text-sm text-white/50">
                              <CheckCircle2 size={14} className="text-orange-500 shrink-0" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <a
                    href={selectedTool.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 transition-all text-white font-bold flex items-center justify-center gap-2"
                  >
                    Web Sitesine Git
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}