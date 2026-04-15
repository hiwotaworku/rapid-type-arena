import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypingAreaProps {
  targetText: string;
  userInput: string;
  onInputChange: (value: string) => void;
  isFinished: boolean;
  disabled?: boolean;
}

export const TypingArea: React.FC<TypingAreaProps> = ({
  targetText,
  userInput,
  onInputChange,
  isFinished,
  disabled = false,
}) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!disabled && !isFinished) {
      inputRef.current?.focus();
    }
  }, [disabled, isFinished]);

  const handleClick = () => {
    inputRef.current?.focus();
  };

  const characters = targetText.split('');

  return (
    <div 
      className="relative p-8 rounded-2xl bg-card/40 backdrop-blur-sm border border-border/50 shadow-xl cursor-text font-mono text-2xl leading-relaxed"
      onClick={handleClick}
    >
      <textarea
        ref={inputRef}
        value={userInput}
        onChange={(e) => onInputChange(e.target.value)}
        disabled={disabled || isFinished}
        className="absolute inset-0 opacity-0 cursor-default resize-none pointer-events-none"
        autoFocus
      />
      
      <div className="flex flex-wrap gap-x-[1px] gap-y-2">
        {characters.map((char, index) => {
          let color = 'text-muted-foreground/40';
          let bgColor = 'transparent';
          
          if (index < userInput.length) {
            if (userInput[index] === char) {
              color = 'text-foreground font-medium';
            } else {
              color = 'text-destructive';
              bgColor = 'bg-destructive/10';
            }
          }

          const isCurrent = index === userInput.length && !isFinished;

          return (
            <span
              key={index}
              className={`relative px-[1px] transition-colors duration-200 ${color} ${bgColor} rounded-sm`}
            >
              {isCurrent && (
                <motion.span
                  layoutId="caret"
                  className="absolute left-0 bottom-1 w-0.5 h-7 bg-primary rounded-full shadow-[0_0_8px_rgba(var(--primary),0.5)]"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              )}
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })}
      </div>

      {isFinished && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center rounded-2xl"
        >
          <div className="text-center p-6 bg-card border border-border rounded-xl shadow-2xl">
            <h4 className="text-2xl font-bold mb-2">Race Finished!</h4>
            <p className="text-muted-foreground">Check your stats above.</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};