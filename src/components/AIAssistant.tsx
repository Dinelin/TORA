import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Bot, User, Globe } from 'lucide-react';
import { analyzeIncident } from '../utils/legalAnalyzer';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

type Language = 'uz' | 'ru' | null;

const translations = {
  uz: {
    welcome: 'Assalomu alaykum! 👋\n\nMen sizning huquqiy yordamchi sun\'iy intellektingizman. Men qila olaman:\n\n⚖️ **VOQEALARNI TAHLIL QILISH**: Nima bo\'lganini tasvirlang, men qaysi qonunlar buzilganini aniqlayman\n📋 O\'zbekiston qonunchiligidan aniq moddalarni keltiraman\n🛡️ Sizning konstitutsiyaviy huquqlaringizni tushuntiraman\n📍 Amaliy keyingi qadamlar va huquqiy choralami tavsiya qilaman\n\n**Siz quyidagilarni qilishingiz mumkin:**\n- Sizga sodir bo\'lgan voqeani tasvirlang\n- Huquqlaringiz haqida savol bering\n- O\'zbekiston qonunlari haqida ma\'lumot so\'rang\n\nBugun sizga qanday yordam bera olaman?',
    placeholder: 'Nima bo\'lganini yozing yoki savol bering...',
    send: 'Yuborish',
    examples: {
      detention: 'Politsiya meni sabab aytmasdan ushlab qoldi',
      lawyer: 'Advokat chaqirishga ruxsat bermadilar',
      search: 'Uyimni ordersiz tintuv qilishdi'
    },
    disclaimer: 'Muhim eslatma',
    disclaimerText: 'Bu sun\'iy intellekt faqat umumiy huquqiy ma\'lumot beradi va huquqiy maslahat emas. Aniq vaziyatlar uchun malakali advokat bilan maslahatlashing.'
  },
  ru: {
    welcome: 'Здравствуйте! 👋\n\nЯ ваш юридический AI-помощник. Я могу:\n\n⚖️ **АНАЛИЗИРОВАТЬ ИНЦИДЕНТЫ**: Опишите что произошло, и я определю какие законы были нарушены\n📋 Цитировать конкретные статьи законодательства Узбекистана\n🛡️ Объяснять ваши конституционные права\n📍 Предоставлять практические рекомендации и правовые средства защиты\n\n**Вы можете:**\n- Описать инцидент, который с вами произошел\n- Задать юридические вопросы о ваших правах\n- Запросить информацию о законах Узбекистана\n\nКак я могу вам помочь сегодня?',
    placeholder: 'Опишите что произошло или задайте вопрос...',
    send: 'Отправить',
    examples: {
      detention: 'Полиция задержала меня без объяснения причин',
      lawyer: 'Мне не разрешили позвонить адвокату',
      search: 'Обыскали дом без ордера'
    },
    disclaimer: 'Важное примечание',
    disclaimerText: 'Этот AI-помощник предоставляет только общую юридическую информацию и не является юридической консультацией. Для конкретных правовых ситуаций обратитесь к квалифицированному адвокату.'
  }
};

export default function AIAssistant() {
  const [language, setLanguage] = useState<Language>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleLanguageSelect = (lang: Language) => {
    if (!lang) return;
    setLanguage(lang);
    const welcomeMessage: Message = {
      id: '1',
      role: 'assistant',
      content: translations[lang].welcome,
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  };

  const getLegalResponse = (userMessage: string, lang: Language): string => {
    if (!lang) return '';

    const incidentAnalysis = analyzeIncident(userMessage, lang);

    if (incidentAnalysis && incidentAnalysis.isIncident) {
      let response = incidentAnalysis.summary;

      if (incidentAnalysis.nextSteps.length > 0) {
        response += lang === 'uz'
          ? `\n\n🔍 TAVSIYA ETILGAN KEYINGI QADAMLAR:\n\n`
          : `\n\n🔍 РЕКОМЕНДУЕМЫЕ СЛЕДУЮЩИЕ ШАГИ:\n\n`;
        incidentAnalysis.nextSteps.forEach((step, i) => {
          response += `${i + 1}. ${step}\n`;
        });
      }

      response += lang === 'uz'
        ? `\n\n⚠️ MUHIM:\n`
        : `\n\n⚠️ ВАЖНО:\n`;

      response += lang === 'uz'
        ? `• Darhol advokat bilan bog'laning: O'zbekiston Advokatlar Palatasi +998-71-233-XX-XX\n`
        : `• Немедленно свяжитесь с адвокатом: Палата адвокатов Узбекистана +998-71-233-XX-XX\n`;

      response += lang === 'uz'
        ? `• Prokuraturaga shikoyat qiling\n`
        : `• Подайте жалобу в Прокуратуру\n`;

      response += lang === 'uz'
        ? `• Hamma narsani hujjatlashtiring: sanalar, vaqtlar, ismlar, nishon raqamlari\n`
        : `• Задокументируйте все: даты, время, имена, номера значков\n`;

      response += lang === 'uz'
        ? `• Barcha dalillarni saqlang (fotosuratlar, tibbiy ma'lumotnomalar, guvohlar)\n`
        : `• Сохраните все доказательства (фотографии, медицинские записи, свидетели)\n`;

      return response;
    }

    const lowerMessage = userMessage.toLowerCase();

    if (lang === 'uz') {
      if (lowerMessage.includes('huquq') || lowerMessage.includes('haq')) {
        return 'O\'zbekiston Respublikasi Konstitutsiyasi (26-modda): Har bir shaxs hibsga olingan paytdan advokat yordamidan foydalanish huquqiga ega.\n\nAsosiy huquqlar:\n1. Hibsga olingan paytdan advokat huquqi\n2. Insoniy muomala huquqi (25-modda)\n3. Aybsizlik prezumpsiyasi (27-modda)\n4. O\'ziga qarshi guvohlik bermaslik huquqi\n5. Sud jarayonida himoya huquqi';
      }

      if (lowerMessage.includes('hibsga') || lowerMessage.includes('ushla') || lowerMessage.includes('qo\'lga')) {
        return 'O\'zbekiston Jinoyat-protsessual kodeksi (221-modda):\n\n1. Politsiya faqat qonunda ko\'rsatilgan asoslar bo\'lganda hibsga olishi mumkin\n2. Hibsga olishning maksimal muddati - sud qarorisiz 72 soat\n3. Hibsga olingan paytdan advokat huquqingiz bor\n4. Hibsga olish sababini sizga aytishlari shart\n5. Qarindoshlaringizga bir marta qo\'ng\'iroq qilish huquqingiz bor';
      }

      if (lowerMessage.includes('tintuv') || lowerMessage.includes('qidiru')) {
        return 'O\'zbekistonda tintuv qoidalari (JIK 183-184-moddalar):\n\n1. Uy tintuvi uchun sud qarori kerak\n2. Favqulodda hollarda sud qarorisiz tintuv mumkin (keyinchalik prokurorga xabar berish bilan)\n3. Tintuv guvohlar (понятые) ishtirokida o\'tkaziladi\n4. Avtomobil tintuvi jinoyat shubhasi bo\'lganda ruxsat etiladi\n5. Tintuv protokoli tuziladi';
      }

      if (lowerMessage.includes('advokat')) {
        return 'O\'zbekistonda advokat huquqi:\n\n1. Kam ta\'minlanganlarga bepul advokat taqdim etiladi (JIK 48-modda)\n2. Advokat hibsga olingan paytdan ishtirok etishi mumkin\n3. Advokat bilan uchrashuvlar maxfiyligi kafolatlanadi\n4. Advokat barcha so\'roqlarda qatnashishi mumkin\n5. Advokatdan voz kechish ixtiyoriy va yozma bo\'lishi kerak\n\nToshkentda: +998-71-233-XX-XX (Adliya vazirligi)';
      }

      return 'Iltimos, vaziyatingizni batafsil tasvirlab bering yoki aniq savol bering. Men sizga O\'zbekiston qonunlari asosida yordam bera olaman.';
    } else {
      if (lowerMessage.includes('прав') || lowerMessage.includes('право')) {
        return 'Конституция Республики Узбекистан (Статья 26): Каждый имеет право на юридическую помощь с момента задержания.\n\nОсновные права:\n1. Право на адвоката с момента задержания\n2. Право на гуманное обращение (Статья 25)\n3. Презумпция невиновности (Статья 27)\n4. Право не свидетельствовать против себя\n5. Право на защиту в судебном процессе';
      }

      if (lowerMessage.includes('задержан') || lowerMessage.includes('задержали') || lowerMessage.includes('арест')) {
        return 'Уголовно-процессуальный кодекс Узбекистана (Статья 221):\n\n1. Полиция может задержать только при наличии оснований, указанных в законе\n2. Максимальный срок задержания - 72 часа без судебного решения\n3. Вы имеете право на адвоката с момента задержания\n4. Обязаны сообщить причину задержания\n5. Имеете право на один телефонный звонок родственникам';
      }

      if (lowerMessage.includes('обыск')) {
        return 'Правила обыска в Узбекистане (УПК статьи 183-184):\n\n1. Требуется постановление суда для обыска жилища\n2. В экстренных случаях возможен обыск без постановления (с последующим уведомлением прокурора)\n3. Обыск производится в присутствии понятых (свидетелей)\n4. Обыск автомобиля разрешен при подозрении на преступление\n5. Составляется протокол обыска';
      }

      if (lowerMessage.includes('адвокат')) {
        return 'Право на адвоката в Узбекистане:\n\n1. Бесплатный адвокат предоставляется малоимущим (УПК статья 48)\n2. Адвокат допускается к участию с момента задержания\n3. Конфиденциальность встреч с адвокатом гарантируется\n4. Адвокат может присутствовать при всех допросах\n5. Отказ от адвоката должен быть добровольным и письменным\n\nВ Ташкенте: +998-71-233-XX-XX (Министерство юстиции)';
      }

      return 'Пожалуйста, опишите вашу ситуацию более подробно или задайте конкретный вопрос. Я могу помочь вам на основании законодательства Узбекистана.';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !language) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getLegalResponse(userMessage.content, language),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 800);
  };

  if (!language) {
    return (
      <div className="py-16 bg-white" id="ai-assistant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Globe className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Language / Tilni tanlang</h2>
            <p className="text-lg text-gray-600">
              Choose your preferred language • Выберите предпочитаемый язык
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <button
              onClick={() => handleLanguageSelect('uz')}
              className="group relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="text-6xl mb-4">🇺🇿</div>
              <h3 className="text-2xl font-bold mb-2">O'zbekcha</h3>
              <p className="text-blue-100">O'zbek tilida davom etish</p>
              <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </button>

            <button
              onClick={() => handleLanguageSelect('ru')}
              className="group relative bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-8 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="text-6xl mb-4">🇷🇺</div>
              <h3 className="text-2xl font-bold mb-2">Русский</h3>
              <p className="text-red-100">Продолжить на русском</p>
              <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const t = translations[language];

  return (
    <div className="py-16 bg-white" id="ai-assistant">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Bot className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {language === 'uz' ? 'Sun\'iy Intellekt Huquqiy Yordamchi' : 'AI Юридический Помощник'}
          </h2>
          <p className="text-lg text-gray-600">
            {language === 'uz'
              ? 'Voqeani tasvirlab bering yoki savol bering'
              : 'Опишите инцидент или задайте вопрос'
            }
          </p>
          <button
            onClick={() => {
              setLanguage(null);
              setMessages([]);
            }}
            className="mt-2 text-sm text-blue-600 hover:text-blue-700 flex items-center justify-center mx-auto gap-1"
          >
            <Globe className="h-4 w-4" />
            {language === 'uz' ? 'Tilni o\'zgartirish' : 'Изменить язык'}
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden">
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex items-start space-x-3 animate-fadeIn ${
                  message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${
                    message.role === 'user' ? 'bg-blue-600' : 'bg-gray-700'
                  }`}
                >
                  {message.role === 'user' ? (
                    <User className="h-5 w-5 text-white" />
                  ) : (
                    <Bot className="h-5 w-5 text-white" />
                  )}
                </div>
                <div
                  className={`flex-1 rounded-lg p-3 transition-all duration-300 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white ml-12'
                      : 'bg-white text-gray-900 mr-12 border border-gray-200'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start space-x-3 animate-fadeIn">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 rounded-lg p-3 bg-white border border-gray-200 mr-12">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4 bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Send className="h-5 w-5" />
                <span>{t.send}</span>
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInput(t.examples.detention)}
                className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-full hover:bg-red-200 transition-colors"
              >
                🚨 {language === 'uz' ? 'Noqonuniy hibsga olish' : 'Незаконное задержание'}
              </button>
              <button
                type="button"
                onClick={() => setInput(t.examples.lawyer)}
                className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-full hover:bg-red-200 transition-colors"
              >
                🚨 {language === 'uz' ? 'Advokatdan mahrum qilish' : 'Отказ в адвокате'}
              </button>
              <button
                type="button"
                onClick={() => setInput(t.examples.search)}
                className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-full hover:bg-red-200 transition-colors"
              >
                🚨 {language === 'uz' ? 'Noqonuniy tintuv' : 'Незаконный обыск'}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex">
            <MessageSquare className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-1">{t.disclaimer}</p>
              <p>{t.disclaimerText}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
