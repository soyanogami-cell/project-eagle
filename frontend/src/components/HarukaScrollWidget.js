import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { playHarukaVoice } from '../utils/audio';
import './HarukaScrollWidget.css';

export default function HarukaScrollWidget({ type, level, word, isEn }) {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voicePlayed, setVoicePlayed] = useState(false);

  // Determine dynamic tsundere quotes based on the category/type and language
  let quote = '';
  let categoryLabel = '学習項目';
  
  if (isEn) {
    if (type === 'jlpt') {
      quote = `Wait! Don't tell me you're satisfied just by clearing this little JLPT quiz?! In the app version, I'll thoroughly train you to fix all your weaknesses! Come on, sign up for free and follow me! ...N-Not like I want you to follow me or anything!`;
      categoryLabel = `JLPT ${level || ''}`;
    } else if (type === 'toeic') {
      quote = `Business English is all about speed and practical skills! In the app's AI Conversation and Part 5 practice, I can boost your reaction time by 10x! Come on, register for free and join me... b-but don't get the wrong idea!`;
      categoryLabel = 'TOEIC';
    } else if (type === 'eiken') {
      quote = `If you want to pass the Eiken test, studying vocabulary isn't enough! The app offers full mock exams and AI speaking practice completely for free. Come on, start now and prove your dedication to me!`;
      categoryLabel = `Eiken ${level || ''}`;
    } else if (type === 'kanji') {
      quote = `Don't celebrate just because you memorized a single kanji! With the app's flashcards and AI review, you can learn much faster. Register now, okay?! ...It's for your own good!`;
      categoryLabel = `JLPT Kanji`;
    } else if (type === 'grammar') {
      quote = `Are you sure you really understood how to use this grammar? The app's AI essay feedback will find your subtle mistakes instantly. Fixing weaknesses early is the key to passing!`;
      categoryLabel = `JLPT Grammar`;
    } else {
      quote = `Leaving your weaknesses unresolved is against my department's policy! The app will automatically generate the perfect review plan just for you. Now, let's achieve your goals together!`;
    }
  } else {
    if (type === 'jlpt') {
      quote = `「ちょっと！JLPTクイズを解いたくらいで満足してないでしょうね？アプリ版なら、私があなたの弱点を徹底的にしごいてあげるわ！ほら、無料で登録して私についてきなさいよね！」`;
      categoryLabel = `JLPT ${level || ''}`;
    } else if (type === 'toeic') {
      quote = `「ビジネス英語は実戦力とスピードが命よ！アプリ版のAI英会話やPart5実践なら、あなたの瞬発力を10倍にしてあげるわ。…べ、別についてきてほしいわけじゃないんだから！」`;
      categoryLabel = 'TOEIC';
    } else if (type === 'eiken') {
      quote = `「英検合格を目指すなら、単語だけじゃ全然足りないわ！アプリ版ならAI発音や本格模擬試験が完全無料で使えるのよ。さあ、今すぐ始めて私に合格を誓いなさい！」`;
      categoryLabel = `英検 ${level || ''}`;
    } else if (type === 'kanji') {
      quote = `「漢字の読み書きを1個覚えたくらいで終わりじゃないわ。アプリ版のフラッシュカードとAI復習ならもっと効率的に覚えられるんだから！ほら、早く登録しなさいよ！」`;
      categoryLabel = `JLPT 漢字`;
    } else if (type === 'grammar') {
      quote = `「この文法の使い方、本当に理解できた？アプリ版のAI英作文なら、あなたの不自然なミスを一瞬で見つけてあげるわ。弱点は早めに直すのが合格への鉄則よ！」`;
      categoryLabel = `JLPT 文法`;
    } else {
      quote = `「弱点を放置するのは私の部のポリシーに反するの！アプリ版ならあなたのための最適な復習メニューをAIが自動で作ってあげるわ。さあ、私と一緒に合格を目指しなさいよね！」`;
    }
  }

  // Add quotation marks for Japanese quotes
  const formattedQuote = isEn ? `"${quote}"` : quote;

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return;
      
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      
      // Show when user scrolled past 40% of the page
      if (scrollHeight > 0 && (scrollPos / scrollHeight) > 0.4) {
        setVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  // Handle typing animation when it becomes visible
  useEffect(() => {
    if (visible && !isTyping && displayedText === '') {
      setIsTyping(true);
      
      // Play Haruka's tsundere tap voice when appearing
      if (!voicePlayed) {
        playHarukaVoice('tap');
        setVoicePlayed(true);
      }

      let index = 0;
      const interval = setInterval(() => {
        setDisplayedText((prev) => prev + formattedQuote.charAt(index));
        index++;
        if (index >= formattedQuote.length) {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 25);
      return () => clearInterval(interval);
    }
  }, [visible]);

  if (!visible || dismissed) return null;

  const handleClose = (e) => {
    e.stopPropagation();
    setVisible(false);
    setDismissed(true);
  };

  const handleCTA = () => {
    // Navigate with target referral parameters
    const targetUrl = `/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level || '')}&ref_type=${encodeURIComponent(type)}`;
    navigate(targetUrl);
  };

  return (
    <div className="haruka-scroll-widget">
      {/* Glossmorphic Card container */}
      <div className="haruka-widget-card" onClick={handleCTA}>
        <button className="haruka-widget-close" onClick={handleClose} aria-label="Close widget">×</button>
        
        <div className="haruka-widget-content">
          {/* Mascot Portrait */}
          <div className="haruka-widget-mascot-container">
            <picture>
              <source srcSet="/images/haruka_tsundere.webp" type="image/webp" />
              <img 
                src="/images/haruka_tsundere.png" 
                alt="Haruka Mascot" 
                className="haruka-widget-mascot"
                loading="lazy"
                width="80"
                height="80"
                fetchpriority="low"
              />
            </picture>
            <span className="haruka-widget-badge">{categoryLabel}</span>
          </div>
          
          {/* Speech area */}
          <div className="haruka-widget-body">
            <div className="haruka-widget-speech">
              <p>
                {displayedText}
                {isTyping && <span className="haruka-widget-cursor">|</span>}
              </p>
            </div>
            
            {/* Direct premium CTA inside bubble */}
            <button className="haruka-widget-btn">
              {isEn ? "Start Free with Haruka 💖" : "ハルカ部長と無料で始める 💖"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
