import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Zap, Target, RefreshCcw, Keyboard, Trophy } from 'lucide-react';
import { TypingArea } from './TypingArea';
import { StatCard } from './StatCard';
import { useTypingRace } from '@/hooks/use-typing-race';
import { PARAGRAPHS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

export const TypingRace: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(() => 
    Math.floor(Math.random() * PARAGRAPHS.length)
  );
  
  const { 
    userInput, 
    handleInput, 
    isFinished, 
    stats, 
    reset, 
    progress 
  } = useTypingRace(PARAGRAPHS[currentTextIndex]);

  const handleRestart = useCallback(() => {
    const nextIndex = Math.floor(Math.random() * PARAGRAPHS.length);
    setCurrentTextIndex(nextIndex);
    reset(PARAGRAPHS[nextIndex]);
    toast.info("Race reset! Start typing to begin.");
  }, [reset]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      {/* Header section with Hero Image background */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden min-h-[300px] flex flex-col items-center justify-center text-center p-8 border border-border shadow-2xl"
      >
        <div 
          className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/08214fdd-e7ee-46d6-ae77-98480ece3fe1/typing-hero-bg-114f90b4-1776242571196.webp')` }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm mb-4">
            <Keyboard className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">TypeMaster Pro</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground">
            Race Against <span className="text-primary italic">Time</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Test your typing speed and accuracy. Beat your records and become the master of the keyboard.
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Speed (WPM)" 
          value={stats.wpm} 
          icon={Zap} 
          color="bg-amber-500" 
          delay={0.1}
        />
        <StatCard 
          label="Accuracy" 
          value={`${stats.accuracy}%`} 
          icon={Target} 
          color="bg-emerald-500" 
          delay={0.2}
        />
        <StatCard 
          label="Time" 
          value={formatTime(stats.elapsedTime)} 
          icon={Timer} 
          color="bg-blue-500" 
          delay={0.3}
        />
      </div>

      {/* Main Race Area */}
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Current Challenge
            </h2>
            <div className="px-3 py-1 rounded-md bg-muted text-xs font-mono">
              {PARAGRAPHS[currentTextIndex].length} chars
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleRestart}
            className="flex items-center gap-2 hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <RefreshCcw className="w-4 h-4" />
            New Text
          </Button>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-xs font-medium text-muted-foreground px-1">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          
          <TypingArea 
            targetText={PARAGRAPHS[currentTextIndex]}
            userInput={userInput}
            onInputChange={handleInput}
            isFinished={isFinished}
          />
        </div>

        <div className="flex justify-center pt-8">
          <Button 
            onClick={handleRestart}
            size="lg"
            className="rounded-full px-12 py-6 text-lg font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            {isFinished ? "Try Again" : "Restart Race"}
          </Button>
        </div>
      </div>

      {/* Footer Info */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-muted-foreground text-sm pt-12 border-t border-border/50"
      >
        <p>Tip: Start typing to begin the timer automatically. Accuracy counts!</p>
        <p className="mt-2 opacity-50 font-mono">Build with React 19 + Framer Motion + Shadcn</p>
      </motion.footer>

      <AnimatePresence>
        {isFinished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            {/* Celebration Confetti Placeholder Effect */}
            <div className="text-9xl pointer-events-none opacity-20">🎉</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};