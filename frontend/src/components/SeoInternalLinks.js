import React from 'react';
import { Link } from 'react-router-dom';
import { JLPT_WORDS, TOEIC_WORDS, EIKEN_WORDS, KANJI_LIST, GRAMMAR_LIST, QUIZ_LIST } from '../data/seoMasterList';

// Helper to shuffle arrays and pick N elements
const slugifyGrammar = (str) => {
  if (str === undefined || str === null) return '';
  const stringified = typeof str === 'string' ? str : String(str);
  return stringified.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

const getRandomElements = (arr, num, excludeWord) => {
  const filtered = arr.filter(item => {
    if (item && typeof item === 'object') {
      return item.base !== excludeWord && item.id !== excludeWord && item.id.toLowerCase() !== String(excludeWord).toLowerCase();
    }
    return item !== excludeWord;
  });
  const shuffled = [...filtered].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, num);
};

export default function SeoInternalLinks({ type, level, currentWord, isEn, color = '#ff007f' }) {
  let listToUse = [];
  let title = isEn ? 'Recommended Lessons' : 'おすすめの学習コンテンツ';
  let getPath = (item) => '/';
  
  const cleanLevel = level ? level.toLowerCase().replace(/grade|pre/g, '') : '';
  const levelKey = level ? (level === 'Pre2' ? 'Pre2' : level === 'Grade2' ? 'Grade2' : level === 'Grade3' ? 'Grade3' : level === 'Grade4' ? 'Grade4' : level === 'Grade5' ? 'Grade5' : cleanLevel) : 'n5';

  if (type === 'jlpt') {
    listToUse = JLPT_WORDS[levelKey] || JLPT_WORDS.n5;
    title = isEn 
      ? `Other Essential JLPT ${level || 'N5'} Words` 
      : `他の JLPT ${level || 'N5'} の重要単語`;
    getPath = (item) => `/guide/jlpt/vocab/${encodeURIComponent(item.toLowerCase())}`;
  } else if (type === 'toeic') {
    listToUse = TOEIC_WORDS;
    title = isEn 
      ? 'Other Essential TOEIC Words' 
      : '他の TOEIC 頻出重要単語';
    getPath = (item) => `/guide/toeic/vocab/${encodeURIComponent(item.toLowerCase())}`;
  } else if (type === 'eiken') {
    listToUse = EIKEN_WORDS[level] || EIKEN_WORDS.Grade3;
    const levelDisplay = level ? (level === 'Grade5' ? '5級' : level === 'Grade4' ? '4級' : level === 'Grade3' ? '3級' : level === 'Pre2' ? '準2級' : '2級') : '';
    title = isEn 
      ? `Other Essential Eiken ${level || 'Grade 3'} Words` 
      : `他の 英検${levelDisplay} の重要単語`;
    getPath = (item) => `/guide/eiken/vocab/${encodeURIComponent(item.toLowerCase())}`;
  } else if (type === 'kanji') {
    listToUse = KANJI_LIST[levelKey] || KANJI_LIST.n5;
    title = isEn 
      ? `Other Essential JLPT ${level || 'N5'} Kanji` 
      : `他の JLPT ${level || 'N5'} のおすすめ漢字`;
    getPath = (item) => `/guide/kanji/${levelKey}/${encodeURIComponent(item.toLowerCase())}`;
  } else if (type === 'grammar') {
    listToUse = GRAMMAR_LIST[levelKey] || GRAMMAR_LIST.n5;
    title = isEn 
      ? `Other Essential JLPT ${level || 'N5'} Grammar` 
      : `他の JLPT ${level || 'N5'} のおすすめ文法`;
    getPath = (item) => `/guide/grammar/${levelKey}/${encodeURIComponent(slugifyGrammar(item).toLowerCase())}`;
  } else if (type === 'quiz') {
    listToUse = QUIZ_LIST[levelKey] || QUIZ_LIST.n5;
    title = isEn 
      ? `Other Recommended JLPT ${level || 'N5'} Quizzes` 
      : `他の JLPT ${level || 'N5'} のおすすめ確認クイズ`;
    getPath = (item) => `/guide/quiz/${levelKey}/${item.category}/${item.id.toLowerCase()}`;
  }

  // Pick 3 random related words/items
  const itemsToShow = getRandomElements(listToUse, 3, currentWord);

  if (itemsToShow.length === 0) return null;

  return (
    <div style={{
      margin: '40px 0 20px',
      padding: '24px',
      background: 'rgba(255, 255, 255, 0.02)',
      border: '1px solid rgba(255, 255, 255, 0.06)',
      boxShadow: 'inset 0 0 15px rgba(255, 255, 255, 0.01)',
      borderRadius: '20px',
      backdropFilter: 'blur(10px)'
    }}>
      <h3 style={{
        fontSize: '1.2rem',
        fontWeight: '800',
        color: 'var(--text-primary)',
        marginBottom: '20px',
        textAlign: 'left',
        borderLeft: `4px solid ${color}`,
        paddingLeft: '12px'
      }}>
        {title}
      </h3>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        width: '100%'
      }}>
        {itemsToShow.map((item, idx) => (
          <Link
            key={idx}
            to={getPath(item) + (isEn ? '-en' : '')}
            className="seo-internal-link-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '20px',
              background: 'var(--card-bg)',
              border: '1px solid var(--card-border)',
              borderRadius: '16px',
              textDecoration: 'none',
              transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = color + '60';
              e.currentTarget.style.boxShadow = `0 8px 24px ${color}15`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.borderColor = 'var(--card-border)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
            }}
          >
            <span style={{
              fontSize: type === 'kanji' ? '2.5rem' : '1.4rem',
              fontWeight: '800',
              color: color,
              marginBottom: '8px',
              textShadow: `0 0 10px ${color}20`
            }}>
              {item && typeof item === 'object' ? item.base : item}
            </span>
            <span style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              fontWeight: 'bold',
              letterSpacing: '0.05rem'
            }}>
              {isEn ? "View Lesson ➔" : "解説ページを見る ➔"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

