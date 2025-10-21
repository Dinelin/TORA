interface LegalViolation {
  article: string;
  title: string;
  titleUz: string;
  titleRu: string;
  description: string;
  remedy: string;
}

interface IncidentAnalysis {
  isIncident: boolean;
  violations: LegalViolation[];
  summary: string;
  nextSteps: string[];
}

export function analyzeIncident(message: string, language: 'uz' | 'ru' = 'uz'): IncidentAnalysis | null {
  const lowerMessage = message.toLowerCase();

  const incidentKeywords = [
    'police', 'politsiya', 'полиция', 'милиция',
    'officer', 'xodim', 'офицер',
    'detained', 'qo\'lga olindi', 'задержали', 'ushla',
    'arrested', 'hibsga olindi', 'арестовали',
    'searched', 'tintuv', 'обыскали',
    'beat', 'urdi', 'избили', 'ударили', 'kaltakla',
    'threatened', 'tahdid', 'угрожали',
    'refused', 'rad etdi', 'отказали',
    'took', 'oldi', 'забрали', 'взяли',
    'didn\'t allow', 'ruxsat bermadi', 'не разрешили',
    'stopped', 'to\'xtatdi', 'остановили',
    'demanded', 'talab qildi', 'требовали',
    'forced', 'majbur qildi', 'заставили',
    'insulted', 'haqorat', 'оскорбил',
    'damaged', 'buzdi', 'повредил',
    'stole', 'o\'g\'irladi', 'украл',
    'violence', 'zo\'ravonlik', 'насилие',
    'wife', 'xotin', 'жена', 'husband', 'er', 'муж'
  ];

  const hasIncidentKeyword = incidentKeywords.some(keyword => lowerMessage.includes(keyword));

  if (!hasIncidentKeyword) {
    return null;
  }

  const violations: LegalViolation[] = [];
  const nextSteps: string[] = [];

  if (
    (lowerMessage.includes('detained') || lowerMessage.includes('задержали') || lowerMessage.includes('qo\'lga olindi') ||
     lowerMessage.includes('arrest') || lowerMessage.includes('hibsga') || lowerMessage.includes('арест')) &&
    (lowerMessage.includes('no reason') || lowerMessage.includes('без причин') || lowerMessage.includes('sabab') ||
     lowerMessage.includes('didn\'t tell') || lowerMessage.includes('не сказали') || lowerMessage.includes('aytmadi'))
  ) {
    violations.push({
      article: 'УПК РУз статья 221',
      title: 'Unlawful Detention',
      titleUz: 'Noqonuniy hibsga olish',
      titleRu: 'Незаконное задержание',
      description: 'Police can only detain with legal grounds specified in Criminal Procedure Code Article 221. They must inform you immediately of the reason for detention. Detention without stated grounds violates your constitutional rights.',
      remedy: 'УПК статья 221: задержание допускается только при наличии оснований, указанных в законе. Отсутствие оснований делает задержание незаконным.'
    });

    if (language === 'uz') {
      nextSteps.push('Hibsga olingan aniq vaqt, sana va joyni hujjatlashtiring');
      nextSteps.push('Xodimlarning ismlari va nishon raqamlarini oling');
      nextSteps.push('Prokuraturaga shikoyat qiling');
      nextSteps.push('Noqonuniy hibsga olish uchun fuqarolik da\'vosi qiling');
    } else {
      nextSteps.push('Задокументируйте точное время, дату и место задержания');
      nextSteps.push('Получите имена и номера значков офицеров');
      nextSteps.push('Подайте жалобу в Прокуратуру');
      nextSteps.push('Рассмотрите подачу гражданского иска за незаконное задержание');
    }
  }

  if (
    (lowerMessage.includes('72 hour') || lowerMessage.includes('3 day') || lowerMessage.includes('three day') ||
     lowerMessage.includes('72 соат') || lowerMessage.includes('72 часа')) &&
    (lowerMessage.includes('more') || lowerMessage.includes('longer') || lowerMessage.includes('ko\'proq') || lowerMessage.includes('больше'))
  ) {
    violations.push({
      article: 'УПК РУз статья 226',
      title: 'Exceeding Maximum Detention Period',
      titleUz: 'Hibsga olish muddatini oshirish',
      titleRu: 'Превышение срока задержания',
      description: 'Article 226 of Criminal Procedure Code limits detention to 72 hours without court approval. Exceeding this violates constitutional guarantees and criminal procedure law.',
      remedy: 'УПК статья 226: Срок задержания не может превышать 72 часа без решения суда. Превышение этого срока является грубым нарушением.'
    });

    nextSteps.push('Request immediate release or court hearing');
    nextSteps.push('Contact lawyer immediately if not yet provided');
    nextSteps.push('File habeas corpus petition through attorney');
    nextSteps.push('Document all extension violations for future civil claim');
  }

  if (
    (lowerMessage.includes('lawyer') || lowerMessage.includes('attorney') || lowerMessage.includes('advokat') || lowerMessage.includes('адвокат')) &&
    (lowerMessage.includes('refused') || lowerMessage.includes('denied') || lowerMessage.includes('didn\'t') ||
     lowerMessage.includes('rad etdi') || lowerMessage.includes('отказали') || lowerMessage.includes('не дали'))
  ) {
    violations.push({
      article: 'Конституция РУз статья 26, УПК статья 48',
      title: 'Denial of Right to Legal Counsel',
      titleUz: 'Advokat huquqidan mahrum qilish',
      titleRu: 'Отказ в праве на адвоката',
      description: 'Constitution Article 26 and Criminal Procedure Code Article 48 guarantee the right to legal counsel from the moment of detention. Any denial or delay of this right is a serious constitutional violation.',
      remedy: 'Конституция статья 26: каждый имеет право на юридическую помощь с момента задержания. УПК статья 48: отказ в доступе к адвокату является грубым нарушением.'
    });

    nextSteps.push('Demand lawyer immediately and document refusal');
    nextSteps.push('Refuse to answer questions without lawyer present');
    nextSteps.push('File complaint with Bar Association and Prosecutor\'s Office');
    nextSteps.push('Request disciplinary action against officers who denied access');
  }

  if (
    (lowerMessage.includes('search') || lowerMessage.includes('tintuv') || lowerMessage.includes('обыск')) &&
    (lowerMessage.includes('home') || lowerMessage.includes('house') || lowerMessage.includes('apartment') ||
     lowerMessage.includes('uy') || lowerMessage.includes('квартир') || lowerMessage.includes('дом')) &&
    (lowerMessage.includes('no warrant') || lowerMessage.includes('without') || lowerMessage.includes('hujjatsiz') ||
     lowerMessage.includes('без') || lowerMessage.includes('ордер'))
  ) {
    violations.push({
      article: 'УПК РУз статья 183',
      title: 'Unlawful Search of Residence',
      titleUz: 'Noqonuniy uy tintuvi',
      titleRu: 'Незаконный обыск жилища',
      description: 'Article 183 requires court warrant for residential searches. Searches without warrant (except emergency cases with prosecutor notification) violate constitutional protection of home inviolability.',
      remedy: 'УПК статья 183: обыск жилища производится на основании постановления суда. Обыск без постановления суда (за исключением экстренных случаев) является незаконным.'
    });

    nextSteps.push('Do not consent to search, clearly state "I do not consent"');
    nextSteps.push('Request to see court warrant and note if not provided');
    nextSteps.push('Document items taken without proper protocol');
    nextSteps.push('File motion to suppress evidence obtained illegally');
    nextSteps.push('File complaint for unlawful search');
  }

  if (
    (lowerMessage.includes('search') || lowerMessage.includes('tintuv') || lowerMessage.includes('обыск')) &&
    (lowerMessage.includes('no witness') || lowerMessage.includes('no понятые') || lowerMessage.includes('guvohsiz') ||
     lowerMessage.includes('без понятых') || lowerMessage.includes('без свидетел'))
  ) {
    violations.push({
      article: 'УПК РУз статья 184',
      title: 'Search Without Required Witnesses',
      titleUz: 'Guvohsiz tintuv',
      titleRu: 'Обыск без понятых',
      description: 'Article 184 mandates presence of witnesses (понятые) during searches. Conducting search without witnesses makes the procedure illegal and evidence inadmissible.',
      remedy: 'УПК статья 184: обыск производится в присутствии не менее двух понятых. Отсутствие понятых делает обыск незаконным.'
    });

    nextSteps.push('Note in any statement that no witnesses were present');
    nextSteps.push('Refuse to sign search protocol citing absence of witnesses');
    nextSteps.push('File motion to exclude evidence due to procedural violation');
    nextSteps.push('Report violation to prosecutor\'s office');
  }

  if (
    (lowerMessage.includes('beat') || lowerMessage.includes('hit') || lowerMessage.includes('struck') ||
     lowerMessage.includes('urdi') || lowerMessage.includes('избили') || lowerMessage.includes('ударили') ||
     lowerMessage.includes('torture') || lowerMessage.includes('qiynoq') || lowerMessage.includes('пытк'))
  ) {
    violations.push({
      article: 'Конституция РУз статья 25, Уголовный кодекс статья 235',
      title: 'Torture and Ill-Treatment',
      titleUz: 'Qiynoq va yomon muomala',
      titleRu: 'Пытки и жестокое обращение',
      description: 'Constitution Article 25 prohibits torture and cruel treatment. Criminal Code Article 235 criminalizes torture. Any physical abuse by police constitutes serious criminal offense.',
      remedy: 'Конституция статья 25: запрещаются пытки и жестокое обращение. УК статья 235: применение пыток должностным лицом - преступление, наказуемое лишением свободы.'
    });

    nextSteps.push('IMMEDIATELY seek medical attention and document all injuries');
    nextSteps.push('Take photographs of all bruises, marks, and injuries');
    nextSteps.push('File criminal complaint against officers for torture');
    nextSteps.push('Request forensic medical examination');
    nextSteps.push('Contact human rights organizations and UN mechanisms');
    nextSteps.push('Consider filing with CAT (Committee Against Torture)');
  }

  if (
    (lowerMessage.includes('forced') || lowerMessage.includes('made me') || lowerMessage.includes('majbur') || lowerMessage.includes('заставили')) &&
    (lowerMessage.includes('confess') || lowerMessage.includes('sign') || lowerMessage.includes('iqror') ||
     lowerMessage.includes('imzola') || lowerMessage.includes('признаться') || lowerMessage.includes('подписать'))
  ) {
    violations.push({
      article: 'Конституция РУз статья 26, УПК статья 18',
      title: 'Coerced Confession',
      titleUz: 'Majburiy iqror bo\'lish',
      titleRu: 'Принуждение к признанию',
      description: 'Article 26 protects against self-incrimination. Article 18 prohibits coerced confessions. Any confession obtained through force, threats, or coercion is inadmissible.',
      remedy: 'Конституция статья 26 и УПК статья 18: никто не может быть принужден к даче показаний против себя. Доказательства, полученные с нарушением закона, недопустимы.'
    });

    nextSteps.push('Immediately inform lawyer of coerced confession');
    nextSteps.push('File statement retracting confession and explaining coercion');
    nextSteps.push('Request medical/psychological examination for trauma');
    nextSteps.push('File criminal complaint for exceeding authority');
    nextSteps.push('Move to exclude confession as inadmissible evidence');
  }

  if (
    (lowerMessage.includes('call') || lowerMessage.includes('phone') || lowerMessage.includes('qo\'ng\'iroq') || lowerMessage.includes('звонок')) &&
    (lowerMessage.includes('didn\'t allow') || lowerMessage.includes('refused') || lowerMessage.includes('ruxsat') ||
     lowerMessage.includes('не разрешили') || lowerMessage.includes('отказ'))
  ) {
    violations.push({
      article: 'УПК РУз статья 226',
      title: 'Denial of Right to Notify Family',
      titleUz: 'Oilaga xabar berish huquqidan mahrum qilish',
      titleRu: 'Отказ в праве уведомить родственников',
      description: 'Article 226 guarantees right to one phone call to notify family of detention. Denial of this right violates procedural guarantees.',
      remedy: 'УПК статья 226: задержанному должно быть обеспечено право на телефонный звонок родственникам. Отказ в этом праве нарушает процессуальные гарантии.'
    });

    nextSteps.push('Demand phone call citing Article 226 УПК');
    nextSteps.push('Document denial of phone call with exact time');
    nextSteps.push('Include in complaint to prosecutor');
    nextSteps.push('Use as evidence of procedural violations in defense');
  }

  if (violations.length === 0) {
    const noViolationMessage = language === 'uz'
      ? 'Sizning tavsifingiz asosida, men potentsial huquqiy buzilishlarni aniqlash uchun ko\'proq aniq tafsilotlarga muhtojman. Iltimos, quyidagilarni taqdim eting:\n- Politsiya tomonidan qanday aniq harakatlar amalga oshirildi\n- Qaysi huquqlarni so\'radingiz va rad etildi\n- Qanday jismoniy kuch yoki tahdidlar ishlatildi\n- To\'g\'ri tartib-qoidalarga rioya qilinganmi'
      : 'На основании вашего описания, мне нужны более конкретные детали для анализа возможных правонарушений. Пожалуйста, предоставьте:\n- Какие именно действия предприняла полиция\n- Какие права вы запросили и вам отказали\n- Применялась ли физическая сила или угрозы\n- Соблюдались ли надлежащие процедуры';

    const defaultSteps = language === 'uz'
      ? [
          'Hamma narsani yozma ravishda darhol hujjatlashtiring',
          'Guvohlarning aloqa ma\'lumotlarini to\'plang',
          'Jismoniy dalillarni saqlang (fotosuratlar, yozuvlar, hujjatlar)',
          'Aniq huquqiy tahlil uchun advokat bilan maslahatlashing'
        ]
      : [
          'Немедленно задокументируйте все в письменной форме',
          'Соберите контактную информацию свидетелей',
          'Сохраните физические доказательства (фотографии, записи, документы)',
          'Проконсультируйтесь с адвокатом для конкретного правового анализа'
        ];

    return {
      isIncident: true,
      violations: [],
      summary: noViolationMessage,
      nextSteps: defaultSteps
    };
  }

  const summaryIntro = language === 'uz'
    ? '⚖️ HUQUQIY TAHLIL\n\nSizning tavsifingiz asosida, O\'zbekiston qonunlarining quyidagi buzilishlari sodir bo\'lgan bo\'lishi mumkin:\n\n'
    : '⚖️ ПРАВОВОЙ АНАЛИЗ\n\nНа основании вашего описания, могли произойти следующие нарушения законодательства Узбекистана:\n\n';

  const summary = summaryIntro + violations.map((v, i) => {
    const title = language === 'uz' ? v.titleUz : v.titleRu;
    return `${i + 1}. ${title}\n   📋 ${v.article}\n   ${v.description}\n\n   ${v.remedy}\n`;
  }).join('\n');

  return {
    isIncident: true,
    violations,
    summary,
    nextSteps
  };
}

export function isQuestion(message: string): boolean {
  const questionIndicators = [
    '?', 'what', 'how', 'when', 'where', 'who', 'why',
    'can i', 'may i', 'should i', 'do i have',
    'nima', 'qanday', 'qachon', 'kim', 'nega',
    'что', 'как', 'когда', 'где', 'кто', 'почему',
    'могу ли', 'должен ли', 'имею ли право'
  ];

  return questionIndicators.some(indicator =>
    message.toLowerCase().includes(indicator)
  );
}
