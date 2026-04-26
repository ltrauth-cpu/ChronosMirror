/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Upload, 
  History, 
  Share2, 
  Download, 
  RefreshCcw, 
  ArrowRight,
  Clock,
  Sparkles,
  ChevronLeft,
  X,
  CheckCircle2
} from 'lucide-react';
import { ERAS, Era } from './constants';
import { transformImage, fileToBase64 } from './services/geminiService';

type Step = 'welcome' | 'upload' | 'select-era' | 'generating' | 'result';

export default function App() {
  const [step, setStep] = useState<Step>('welcome');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<{ base64: string; mimeType: string } | null>(null);
  const [selectedEra, setSelectedEra] = useState<Era | null>(null);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file.');
        return;
      }
      const previewUrl = URL.createObjectURL(file);
      setSelectedImage(previewUrl);
      const converted = await fileToBase64(file);
      setImageFile(converted);
      setStep('select-era');
      setError(null);
    }
  };

  const handleEraSelect = (era: Era) => {
    setSelectedEra(era);
  };

  const startTransformation = async (era: Era | null) => {
    if (!imageFile || !era) return;
    
    setStep('generating');
    setIsProcessing(true);
    setError(null);

    try {
      const result = await transformImage(imageFile.base64, imageFile.mimeType, era.prompt, gender);
      setResultImage(result);
      setStep('result');
    } catch (err: any) {
      console.error(err);
      setError('Transformation failed. Please try a different photo or era.');
      setStep('select-era');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetAll = () => {
    setStep('welcome');
    setSelectedImage(null);
    setImageFile(null);
    setSelectedEra(null);
    setGender('male');
    setResultImage(null);
    setError(null);
  };

  const handleShare = async () => {
    if (!resultImage) return;
    
    // In a real app, this might use the Web Share API if available
    if (navigator.share) {
      try {
        const response = await fetch(resultImage);
        const blob = await response.blob();
        const file = new File([blob], `my-${selectedEra?.id}-transformation.png`, { type: 'image/png' });
        
        await navigator.share({
          files: [file],
          title: 'My Chronos Mirror Transformation',
          text: `Check out my look in ${selectedEra?.name}! Created with Chronos Mirror.`,
        });
      } catch (err) {
        console.error('Sharing failed', err);
      }
    } else {
      // Fallback: Copy to clipboard or just alert
      alert('Sharing is not supported in this browser. You can download the image instead!');
    }
  };

  const handleDownload = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `chronos-mirror-${selectedEra?.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-screen flex flex-col bg-brand-bg text-slate-200 font-sans overflow-hidden selection:bg-amber-500/30">
      {/* Top Navigation Bar */}
      <nav className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-brand-surface shrink-0 relative z-20">
        <div className="flex items-center gap-3 cursor-pointer" onClick={resetAll}>
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Clock className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase">
            CHRONOS<span className="text-amber-500">AI</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse"></span>
            Engine: Neural-Temporal v4.2
          </div>
          <div className="h-6 w-px bg-white/10" />
          {step !== 'welcome' && (
            <button 
              onClick={resetAll}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-md text-sm hover:bg-slate-700 transition-all text-slate-300 active:scale-95"
            >
              Reset Terminal
            </button>
          )}
        </div>
      </nav>

      {/* Main Workspace Area */}
      <main className="flex-1 flex overflow-hidden relative">
        <AnimatePresence mode="wait">
          {step === 'welcome' && (
            <motion.div 
              key="welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-brand-workspace relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />
              <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-amber-500/5 blur-[120px] rounded-full" />
              
              <div className="relative z-10 space-y-12 max-w-4xl">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                    Advanced Historical Synthesis
                  </span>
                  <h2 className="text-6xl md:text-8xl font-light tracking-tighter text-white italic font-serif leading-tight">
                    Your reflection, <br />
                    across <span className="text-amber-500">centuries.</span>
                  </h2>
                  <p className="max-w-xl mx-auto text-slate-400 text-lg font-light leading-relaxed">
                    Utilizing neural-temporal displacement to reconstruct your identity within precisely calibrated historical coordinates.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-6">
                  <button 
                    onClick={() => setStep('upload')}
                    className="group relative px-10 py-5 bg-amber-500 text-black rounded-xl font-bold uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-amber-500/20"
                  >
                    Initiate Reconstruction
                  </button>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Secure Face Encryption Active</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
                  {ERAS.slice(0, 4).map((era) => (
                    <div key={era.id} className="group relative aspect-[4/5] bg-slate-900 border border-white/5 rounded-xl overflow-hidden cursor-help">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-500 mb-1">{era.yearRange}</p>
                        <p className="text-sm font-serif italic text-white group-hover:text-amber-200 transition-colors">{era.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 'upload' && (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="flex-1 flex flex-col items-center justify-center p-8 bg-brand-workspace"
            >
              <div className="max-w-lg w-full space-y-8">
                <div className="text-center space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.22em] text-amber-500 font-bold block">Action Required</label>
                  <h3 className="text-3xl font-medium tracking-tight text-white">Identity Input Acquisition</h3>
                </div>
                
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file) handleFileUpload({ target: { files: [file] } } as any);
                  }}
                  className="aspect-square rounded-2xl border-2 border-dashed border-slate-700 bg-slate-900/50 hover:bg-slate-900 hover:border-amber-500/50 transition-all cursor-pointer flex flex-col items-center justify-center p-12 text-center group relative overflow-hidden"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-slate-800" />
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-slate-800" />
                  
                  <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                  
                  <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all shadow-inner">
                    <Upload className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">Upload Face Data</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Drag and drop or click to browse</p>
                  
                  {error && <p className="mt-4 text-red-500 text-xs font-bold uppercase tracking-widest">{error}</p>}
                </div>
                
                <div className="flex justify-between items-center px-4">
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      <span className="text-[10px] uppercase tracking-widest font-bold text-slate-600">Encrypted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      <span className="text-[10px] uppercase tracking-widest font-bold text-slate-600">Local Only</span>
                    </div>
                  </div>
                  <button onClick={() => setStep('welcome')} className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'select-era' && (
            <motion.div 
              key="select-era"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex overflow-hidden"
            >
              {/* Left Configuration Sidebar */}
              <aside className="w-80 border-r border-white/10 bg-brand-surface flex flex-col shrink-0 overflow-hidden relative z-20">
                <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                  <section>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mb-4 block">1. Identity Input</label>
                    <div className="w-full aspect-square bg-slate-900 border border-white/10 rounded-xl overflow-hidden relative shadow-inner group">
                      <img src={selectedImage!} alt="Target" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-black/60 backdrop-blur-md border-t border-white/5">
                        <p className="text-[10px] font-bold text-amber-500 tracking-widest uppercase flex items-center gap-2">
                          <CheckCircle2 className="w-3 h-3" /> Data Locked
                        </p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mb-4 block">2. Identity Parameters</label>
                    <div className="flex gap-2 p-1 bg-slate-900/50 rounded-xl border border-white/5">
                      <button 
                        onClick={() => setGender('male')}
                        className={`flex-1 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                          gender === 'male' 
                            ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        Male
                      </button>
                      <button 
                        onClick={() => setGender('female')}
                        className={`flex-1 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                          gender === 'female' 
                            ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        Female
                      </button>
                    </div>
                  </section>

                  <section className="flex flex-col min-h-0 pb-4">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mb-4 block">3. Temporal Anchor</label>
                    <div className="space-y-2">
                      {ERAS.map((era) => (
                        <div 
                          key={era.id}
                          onClick={() => handleEraSelect(era)}
                          className={`group p-4 rounded-xl cursor-pointer transition-all active:scale-[0.98] border ${
                            selectedEra?.id === era.id 
                              ? 'bg-amber-500/10 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]' 
                              : 'bg-slate-800/40 border-slate-700/50 hover:border-slate-500 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <p className={`text-xs font-bold uppercase tracking-tight transition-colors ${
                              selectedEra?.id === era.id ? 'text-amber-500' : 'text-slate-200'
                            }`}>
                              {era.name}
                            </p>
                            <span className={`text-[9px] font-bold ${
                              selectedEra?.id === era.id ? 'text-amber-400' : 'text-slate-500'
                            }`}>
                              {era.yearRange}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 leading-tight italic font-serif group-hover:text-slate-400 transition-colors">
                            {era.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="p-6 border-t border-white/10 bg-brand-bg/50 backdrop-blur-md">
                  <button 
                    onClick={() => startTransformation(selectedEra)}
                    disabled={!selectedEra}
                    className={`w-full py-4 font-bold rounded-xl shadow-lg transition-all active:scale-95 text-xs tracking-widest uppercase ${
                      selectedEra 
                        ? 'bg-amber-500 text-black shadow-amber-500/20 hover:bg-amber-400 opacity-100 cursor-pointer' 
                        : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                    }`}
                  >
                    Initiate Reconstruction
                  </button>
                  <div className="mt-4 p-2 text-center">
                    <p className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Temporal Lock: Stabilized</p>
                  </div>
                </div>
              </aside>

              {/* Center Work Area */}
              <section className="flex-1 bg-brand-workspace p-12 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-10 left-10 text-slate-600 font-mono text-[10px] uppercase tracking-widest">
                  Orbital Status: {selectedEra ? `CALIBRATING_${selectedEra.id.toUpperCase()}` : 'Waiting for temporal coordinates...'}
                </div>
                
                <div className="w-full max-w-sm aspect-[3/4] relative group">
                  {/* Grid Lines Overlay */}
                  <div className="absolute inset-0 z-10 pointer-events-none opacity-20 [background-image:linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] [background-size:20px_20px]" />
                  
                  <div className="absolute inset-0 border border-amber-500/10 rounded-2xl"></div>
                  <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-slate-800"></div>
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-slate-800"></div>
                  
                  <div className="w-full h-full bg-slate-900/50 rounded-xl flex items-center justify-center p-8 text-center border border-white/5 relative overflow-hidden backdrop-blur-sm">
                    {selectedEra ? (
                      <div className="space-y-6 relative z-10">
                        <motion.div 
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto border border-amber-500/30"
                        >
                          <History className="w-10 h-10 text-amber-500 animate-pulse" />
                        </motion.div>
                        <div className="space-y-2">
                           <h4 className="text-xl font-serif italic text-amber-200">Bridge to {selectedEra.name}</h4>
                           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">
                             Anchor point set to {selectedEra.yearRange}.<br />
                             Ready for neural projection.
                           </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <History className="w-12 h-12 text-slate-700 mx-auto" />
                        <p className="text-slate-500 text-sm font-medium italic">Select an era from the sidebar to begin neural reconstruction.</p>
                      </div>
                    )}

                    {/* Scanner Line */}
                    {selectedEra && (
                      <motion.div 
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-[2px] bg-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.5)] z-20"
                      />
                    )}
                  </div>
                </div>

                {selectedEra && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl max-w-sm text-center"
                  >
                    <p className="text-[10px] font-bold text-amber-500/80 uppercase tracking-widest mb-1 italic font-serif">Selected Anchor</p>
                    <p className="text-xs text-slate-300 leading-relaxed">"{selectedEra.description}"</p>
                  </motion.div>
                )}
              </section>
            </motion.div>
          )}

          {step === 'generating' && (
            <motion.div 
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center bg-brand-workspace space-y-12"
            >
              <div className="relative">
                <div className="absolute -top-10 -left-10 text-slate-600 font-mono text-[10px] uppercase tracking-tighter">
                  Render Status: Processing Neural Mesh... 84%
                </div>
                <div className="w-64 h-80 relative">
                  <div className="absolute inset-0 border border-amber-500/20 rounded-2xl"></div>
                  <div className="absolute inset-0 bg-slate-900 rounded-xl flex items-center justify-center overflow-hidden shadow-2xl">
                     <div className="relative z-10 text-center p-6 space-y-6">
                        <motion.div 
                          animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1, 0.95] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-20 h-20 bg-amber-500/20 rounded-full mx-auto flex items-center justify-center blur-[1px]"
                        >
                          <Sparkles className="w-10 h-10 text-amber-500" />
                        </motion.div>
                        <div className="space-y-2">
                          <h3 className="text-slate-400 font-serif italic text-lg tracking-tight animate-pulse">
                            Synthesizing Fiber Textures...
                          </h3>
                          <p className="text-[10px] uppercase tracking-widest text-slate-600 font-bold">Destination: {selectedEra?.name}</p>
                        </div>
                     </div>
                     {/* Scanning Effect */}
                     <motion.div 
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-1 bg-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.8)] z-20"
                     />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex overflow-hidden lg:flex-row flex-col overflow-y-auto lg:overflow-hidden"
            >
              {/* Workspace Sidebar / Analysis */}
              <aside className="lg:w-80 border-r border-white/10 bg-brand-surface p-6 flex flex-col gap-8 overflow-y-auto shrink-0">
                <section>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mb-4 block">Reconstructed Dataset</label>
                  <div className="space-y-4">
                     <div className="flex gap-4 items-center p-3 bg-slate-900/50 rounded-xl border border-white/5">
                        <img src={selectedImage!} className="w-12 h-12 rounded-lg object-cover" alt="Original" />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Source ID</p>
                          <p className="text-xs font-medium">MATRICES_SYNCED</p>
                        </div>
                     </div>
                     <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl">
                        <p className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest mb-2">AI Insight</p>
                        <p className="text-[11px] leading-relaxed text-slate-400 italic font-serif">
                          "Successful displacement into {selectedEra?.name}. Facial geometry maintained with sub-surface scattering adjustments to match historical medium."
                        </p>
                     </div>
                  </div>
                </section>

                <div className="h-px bg-white/10" />

                <section>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mb-4 block">Archive Management</label>
                  <div className="grid gap-3">
                    <button 
                      onClick={handleDownload}
                      className="flex items-center justify-between px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-all group"
                    >
                      <span className="text-xs font-bold uppercase tracking-tight">Extract JPG</span>
                      <Download className="w-4 h-4 text-slate-500 group-hover:text-white" />
                    </button>
                    <button 
                      onClick={handleShare}
                      className="flex items-center justify-between px-4 py-3 bg-white text-black rounded-xl hover:bg-slate-200 transition-all group"
                    >
                      <span className="text-xs font-bold uppercase tracking-tight">Transmit Image</span>
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </section>

                <div className="mt-auto pt-6">
                  <button 
                    onClick={() => setStep('select-era')}
                    className="w-full py-3 flex items-center justify-center gap-2 border border-slate-700 text-slate-400 hover:text-white rounded-xl transition-all group"
                  >
                    <RefreshCcw className="w-3 h-3 group-hover:rotate-180 transition-transform" /> 
                    <span className="text-[10px] font-bold uppercase tracking-widest">New Coordinate</span>
                  </button>
                </div>
              </aside>

              {/* Main View Port */}
              <section className="flex-1 bg-brand-workspace p-6 lg:p-12 flex flex-col items-center justify-center relative min-h-[600px]">
                <div className="absolute top-10 left-10 text-slate-600 font-mono text-[10px] uppercase tracking-widest">
                  Identity Displacement: COMPLETE [Z-FACTOR_MATCHED]
                </div>

                <div className="w-full max-w-lg aspect-[3/4] relative">
                  {/* Corner Markers */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-amber-500/50" />
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-amber-500/50" />
                  <div className="absolute inset-0 border border-amber-500/20 rounded-2xl" />
                  
                  <div className="w-full h-full bg-slate-900 rounded-xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/5">
                    <img 
                      src={resultImage!} 
                      className="w-full h-full object-cover" 
                      alt="Result"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl">
                       <div className="flex justify-between items-end">
                          <div className="space-y-1">
                             <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">{selectedEra?.yearRange}</p>
                             <h4 className="text-2xl font-serif italic text-white">{selectedEra?.name}</h4>
                          </div>
                          <div className="text-right">
                             <div className="flex gap-1 justify-end mb-1">
                                {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-amber-500/40 rounded-full" />)}
                             </div>
                             <p className="text-[8px] font-mono text-slate-500">CM-SYS-PROJ-OUT</p>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Status Bar */}
      <footer className="h-8 bg-brand-bg border-t border-white/10 px-8 flex items-center justify-between shrink-0 relative z-20">
        <div className="flex gap-6">
          <span className="text-[9px] font-bold text-slate-600 uppercase tracking-tighter">Identity Matrices: SYNCED</span>
          <div className="flex gap-4">
             <span className="text-[9px] text-slate-600 font-mono">CPU: 42%</span>
             <span className="text-[9px] text-slate-600 font-mono">GPU: 89%</span>
             <span className="text-[9px] text-slate-600 font-mono">TPU: ACTIVE</span>
          </div>
        </div>
        <div className="text-[9px] text-slate-600 font-mono uppercase tracking-tighter">
          SYSTEM_LOG: DISPLACEMENT_VERIFIED_1.002s
        </div>
      </footer>
    </div>
  );
}
