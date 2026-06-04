// 6-Language Educational Lexicon Engine (ローカル高速翻訳ディクショナリ)

const LEXICON = {
  // Common verbs
  'eat': { es: 'comer', 'zh-tw': '吃', 'zh-cn': '吃', ko: '먹다', fr: 'manger' },
  'drink': { es: 'beber', 'zh-tw': '喝', 'zh-cn': '喝', ko: '마시다', fr: 'boire' },
  'go': { es: 'ir', 'zh-tw': '去', 'zh-cn': '去', ko: '가다', fr: 'aller' },
  'come': { es: 'venir', 'zh-tw': '來', 'zh-cn': '来', ko: '오다', fr: 'venir' },
  'buy': { es: 'comprar', 'zh-tw': '買', 'zh-cn': '买', ko: '사다', fr: 'acheter' },
  'sell': { es: 'vender', 'zh-tw': '賣', 'zh-cn': '卖', ko: '팔다', fr: 'vendre' },
  'open': { es: 'abrir', 'zh-tw': '打開', 'zh-cn': '打开', ko: '열다', fr: 'ouvrir' },
  'close': { es: 'cerrar', 'zh-tw': '關閉', 'zh-cn': '关闭', ko: '닫다', fr: 'fermer' },
  'start': { es: 'comenzar', 'zh-tw': '開始', 'zh-cn': '开始', ko: '시작하다', fr: 'commencer' },
  'finish': { es: 'terminar', 'zh-tw': '結束', 'zh-cn': '结束', ko: '끝내다', fr: 'terminer' },
  'love': { es: 'amar', 'zh-tw': '愛', 'zh-cn': '爱', ko: '사랑하다', fr: 'aimer' },
  'hate': { es: 'odiar', 'zh-tw': '憎恨', 'zh-cn': '憎恨', ko: '미워하다', fr: 'détester' },
  'study': { es: 'estudiar', 'zh-tw': '學習', 'zh-cn': '学习', ko: '공부하다', fr: 'étudier' },
  'write': { es: 'escribir', 'zh-tw': '寫', 'zh-cn': '写', ko: '쓰다', fr: 'écrire' },
  'read': { es: 'leer', 'zh-tw': '閱讀', 'zh-cn': '阅读', ko: '읽다', fr: 'lire' },
  'see': { es: 'ver', 'zh-tw': '看', 'zh-cn': '看', ko: '보다', fr: 'voir' },
  'hear': { es: 'oír', 'zh-tw': '聽', 'zh-cn': '听', ko: '듣다', fr: 'entendre' },
  'speak': { es: 'hablar', 'zh-tw': '說', 'zh-cn': '说', ko: '말하다', fr: 'parler' },
  'make': { es: 'hacer', 'zh-tw': '製作', 'zh-cn': '制作', ko: '만들다', fr: 'faire' },
  'take': { es: 'tomar', 'zh-tw': '拿', 'zh-cn': '拿', ko: '취하다', fr: 'prendre' },
  
  // Common adjectives
  'new': { es: 'nuevo', 'zh-tw': '新', 'zh-cn': '新', ko: '새로운', fr: 'nouveau' },
  'old': { es: 'viejo', 'zh-tw': '老', 'zh-cn': '老', ko: '오래된', fr: 'vieux' },
  'easy': { es: 'fácil', 'zh-tw': '容易', 'zh-cn': '容易', ko: '쉬운', fr: 'facile' },
  'difficult': { es: 'difícil', 'zh-tw': '困難', 'zh-cn': '困难', ko: '어려운', fr: 'difficile' },
  'hot': { es: 'caliente', 'zh-tw': '熱', 'zh-cn': '热', ko: '뜨거운', fr: 'chaud' },
  'cold': { es: 'frío', 'zh-tw': '冷', 'zh-cn': '冷', ko: '차가운', fr: 'froid' },
  'big': { es: 'grande', 'zh-tw': '大', 'zh-cn': '大', ko: '큰', fr: 'grand' },
  'small': { es: 'pequeño', 'zh-tw': '小', 'zh-cn': '小', ko: '작은', fr: 'petit' },
  'expensive': { es: 'caro', 'zh-tw': '貴', 'zh-cn': '贵', ko: '비싼', fr: 'cher' },
  'cheap': { es: 'barato', 'zh-tw': '便宜', 'zh-cn': '便宜', ko: '싼', fr: 'bon marché' },
  'high': { es: 'alto', 'zh-tw': '高', 'zh-cn': '高', ko: '높은', fr: 'haut' },
  'low': { es: 'bajo', 'zh-tw': '低', 'zh-cn': '低', ko: '낮은', fr: 'bas' },
  'good': { es: 'bueno', 'zh-tw': '好', 'zh-cn': '好', ko: '좋은', fr: 'bon' },
  'bad': { es: 'malo', 'zh-tw': '坏', 'zh-cn': '坏', ko: '나쁜', fr: 'mauvais' },
  'happy': { es: 'feliz', 'zh-tw': '快樂', 'zh-cn': '快乐', ko: '행복한', fr: 'heureux' },
  'sad': { es: 'triste', 'zh-tw': '悲傷', 'zh-cn': '悲伤', ko: '슬픈', fr: 'triste' },
  'clean': { es: 'limpio', 'zh-tw': '乾淨', 'zh-cn': '干净', ko: '깨끗한', fr: 'propre' },
  'dirty': { es: 'sucio', 'zh-tw': '髒', 'zh-cn': '脏', ko: '더러운', fr: 'sale' },
  'beautiful': { es: 'hermoso', 'zh-tw': '美麗', 'zh-cn': '美丽', ko: '아름다운', fr: 'beau' },
  'strong': { es: 'fuerte', 'zh-tw': '強壯', 'zh-cn': '强壮', ko: '강한', fr: 'fort' },
  'weak': { es: 'débil', 'zh-tw': '虛弱', 'zh-cn': '虚弱', ko: '약한', fr: 'faible' },
  
  // UI Labels and Category Headers
  'Vocabulary Comparison': {
    es: 'Comparación de Vocabulario',
    'zh-tw': '詞彙對比',
    'zh-cn': '词汇对比',
    ko: '어휘 비교',
    fr: 'Comparaison de Vocabulaire'
  },
  'Homonym Comparative': {
    es: 'Comparación Homónima',
    'zh-tw': '同音異義語對比',
    'zh-cn': '同音异义词对比',
    ko: '동음이의어 대비',
    fr: 'Comparatif Homonyme'
  },
  'Near-Synonym Comparative': {
    es: 'Comparación de Sinónimos',
    'zh-tw': '近義詞對比',
    'zh-cn': '近义词对比',
    ko: '유의어 대비',
    fr: 'Comparatif de Synonymes'
  },
  'Antonym Comparative': {
    es: 'Comparación Antónima',
    'zh-tw': '反義詞對比',
    'zh-cn': '反义词对比',
    ko: '반의어 대비',
    fr: 'Comparatif Antonyme'
  },
  'Which one to use?': {
    es: '¿Cuál utilizar?',
    'zh-tw': '該使用哪一個？',
    'zh-cn': '该使用哪一个？',
    ko: '어떤 것을 사용할까요?',
    fr: 'Lequel utiliser ?'
  },
  'Differences Between': {
    es: 'Diferencias entre',
    'zh-tw': '之間的區別',
    'zh-cn': '之间的区别',
    ko: '의 차이점',
    fr: 'Différences entre'
  },
  'and': {
    es: 'y',
    'zh-tw': '與',
    'zh-cn': '与',
    ko: '와',
    fr: 'et'
  },
  'Practical Example': {
    es: 'Ejemplo Práctico',
    'zh-tw': '實用例句',
    'zh-cn': '实用例句',
    ko: '실용 예문',
    fr: 'Exemple Pratique'
  },
  'Syllabus Level': {
    es: 'Nivel del Programa',
    'zh-tw': '課程級別',
    'zh-cn': '课程级别',
    ko: '과정 레벨',
    fr: 'Niveau d\'Étude'
  },
  'Home': {
    es: 'Inicio',
    'zh-tw': '首頁',
    'zh-cn': '首页',
    ko: '홈',
    fr: 'Accueil'
  },
  'Option A': {
    es: 'Opción A',
    'zh-tw': '選項 A',
    'zh-cn': '选项 A',
    ko: '옵션 A',
    fr: 'Option A'
  },
  'Option B': {
    es: 'Opción B',
    'zh-tw': '選項 B',
    'zh-cn': '选项 B',
    ko: '옵션 B',
    fr: 'Option B'
  },
  'Start Free': {
    es: 'Comenzar Gratis',
    'zh-tw': '免費開始',
    'zh-cn': '免费开始',
    ko: '무료로 시작하기',
    fr: 'Commencer Gratuitement'
  },
  'Start Free Training Now': {
    es: 'Comenzar Entrenamiento Gratis Ahora ➔',
    'zh-tw': '立即開始免費訓練 ➔',
    'zh-cn': '立即开始免费训练 ➔',
    ko: '지금 바로 무료 학습 시작하기 ➔',
    fr: 'Commencer l\'Entraînement Gratuit Maintenant ➔'
  },
  'Select the correct Japanese word for this context': {
    es: 'Seleccione la palabra japonesa correcta para este contexto:',
    'zh-tw': '請為此情境選擇正確的日文單詞：',
    'zh-cn': '请为此情境选择正确的日文单词：',
    ko: '이 문맥에 맞는 올바른 일본어 단어를 고르세요:',
    fr: 'Sélectionnez le mot japonais correct pour ce contexte :'
  },
  'Context Nuance:': {
    es: 'Matiz de Contexto:',
    'zh-tw': '情境細微差別：',
    'zh-cn': '情境细微差别：',
    ko: '문맥의 뉘앙스 차이:',
    fr: 'Nuance de Contexte :'
  },
  'How to say in Japanese': {
    es: 'Cómo decir en Japonés',
    'zh-tw': '日文怎麼說',
    'zh-cn': '日文怎么说',
    ko: '일본어로 말하는 법',
    fr: 'Comment dire en Japonais'
  },
  'Bilingual Guide': {
    es: 'Guía Bilingüe',
    'zh-tw': '雙語指南',
    'zh-cn': '双语指南',
    ko: '이중 언어 가이드',
    fr: 'Guide Bilingue'
  },
  'Japanese translation guide for the word': {
    es: 'Guía de traducción al japonés para la palabra',
    'zh-tw': '單詞的日文翻譯指南',
    'zh-cn': '单词的日文翻译指南',
    ko: '단어의 일본어 번역 가이드',
    fr: 'Guide de traduction en japonais du mot'
  }
};

// Fallsback helper to translate any generic English string
export function translate(text, lang) {
  if (!text) return '';
  const lower = String(text).trim().toLowerCase();
  
  // 1. Direct lexicon mapping
  if (LEXICON[lower] && LEXICON[lower][lang]) {
    return LEXICON[lower][lang];
  }
  if (LEXICON[text] && LEXICON[text][lang]) {
    return LEXICON[text][lang];
  }

  // 2. Phrase matching fallbacks
  if (lower.startsWith('how to say "') && lower.endsWith('" in japanese')) {
    const word = text.slice(12, -12);
    const tr = translate(word, lang);
    if (lang === 'es') return `Cómo decir "${tr}" en Japonés`;
    if (lang === 'zh-tw') return `日文的 "${tr}" 怎麼說`;
    if (lang === 'zh-cn') return `日文的 "${tr}" 怎么说`;
    if (lang === 'ko') return `일본어로 "${tr}" 말하기`;
    if (lang === 'fr') return `Comment dire "${tr}" en Japonais`;
  }

  if (lower.includes('essential') && lower.includes('vocabulary')) {
    if (lang === 'es') return 'Vocabulario Esencial';
    if (lang === 'zh-tw') return '核心必修詞彙';
    if (lang === 'zh-cn') return '核心必修词汇';
    if (lang === 'ko') return '필수 어휘';
    if (lang === 'fr') return 'Vocabulaire Essentiel';
  }

  // 3. Fallback: Return original English text or basic rule-based translations
  // This ensures no blank spots in UI rendering
  return text;
}
