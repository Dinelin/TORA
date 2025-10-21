/*import { BookOpen, Scale, FileText, Globe, ArrowRight } from 'lucide-react';

const legalResources = [
  {
    title: "O'zbekiston Konstitutsiyasi",
    titleRu: "Конституция Узбекистана",
    description: "Fundamental rights and freedoms guaranteed by the Constitution of Uzbekistan",
    category: "Constitutional Law",
    icon: Scale,
    color: "blue",
    articles: ["Article 25: Human dignity", "Article 26: Legal counsel", "Article 27: Presumption of innocence"]
  },
  {
    title: "Jinoyat-protsessual kodeksi",
    titleRu: "Уголовно-процессуальный кодекс",
    description: "Criminal procedure code governing arrests, detention, and trial procedures",
    category: "Criminal Procedure",
    icon: FileText,
    color: "purple",
    articles: ["Article 221: Detention grounds", "Article 183-184: Search procedures", "Article 48: Right to defense"]
  },
  {
    title: "Huquq himoyasi",
    titleRu: "Правовая защита",
    description: "Legal protections and remedies available to citizens",
    category: "Legal Protection",
    icon: BookOpen,
    color: "green",
    articles: ["Filing complaints", "Prosecutor oversight", "Civil remedies"]
  },
  {
    title: "International Human Rights",
    titleRu: "Международные права человека",
    description: "UN conventions and international standards ratified by Uzbekistan",
    category: "International Law",
    icon: Globe,
    color: "red",
    articles: ["UDHR", "ICCPR", "CAT Convention"]
  }
];

export default function LegalLibrary() {
  return (
    <div id="legal-library" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="h-14 w-14 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Huquqiy kutubxona / Legal Library
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Правовая библиотека • O'zbekiston qonunlari va xalqaro huquq
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {legalResources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${
                  resource.color === 'blue' ? 'from-blue-500 to-blue-600' :
                  resource.color === 'purple' ? 'from-purple-500 to-purple-600' :
                  resource.color === 'green' ? 'from-green-500 to-green-600' :
                  'from-red-500 to-red-600'
                }`}></div>

                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                      resource.color === 'blue' ? 'bg-blue-100' :
                      resource.color === 'purple' ? 'bg-purple-100' :
                      resource.color === 'green' ? 'bg-green-100' :
                      'bg-red-100'
                    }`}>
                      <Icon className={`h-6 w-6 ${
                        resource.color === 'blue' ? 'text-blue-600' :
                        resource.color === 'purple' ? 'text-purple-600' :
                        resource.color === 'green' ? 'text-green-600' :
                        'text-red-600'
                      }`} />
                    </div>

                    <div className="flex-1">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 ${
                        resource.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                        resource.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                        resource.color === 'green' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {resource.category}
                      </span>

                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {resource.titleRu}
                      </p>
                      <p className="text-gray-700 mb-4">
                        {resource.description}
                      </p>

                      <div className="space-y-2">
                        {resource.articles.map((article, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-sm text-gray-600">
                            <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" />
                            <span>{article}</span>
                          </div>
                        ))}
                      </div>

                      <button className={`mt-6 w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
                        resource.color === 'blue' ? 'bg-blue-600 hover:bg-blue-700 text-white' :
                        resource.color === 'purple' ? 'bg-purple-600 hover:bg-purple-700 text-white' :
                        resource.color === 'green' ? 'bg-green-600 hover:bg-green-700 text-white' :
                        'bg-red-600 hover:bg-red-700 text-white'
                      }`}>
                        Read More / Ko'proq o'qish
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Need Legal Assistance?</h3>
              <p className="text-blue-100">
                Huquqiy yordam kerakmi? • Нужна юридическая помощь?
              </p>
            </div>
            <div className="space-y-2">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm text-blue-100">O'zbekiston Advokatlar Palatas</p>
                <p className="font-semibold">+998 71 233-XX-XX</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm text-blue-100">Prokuratura / Прокуратура</p>
                <p className="font-semibold">+998 71 239-XX-XX</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
*/


import { BookOpen, Scale, FileText, Globe, ArrowRight } from 'lucide-react';

const legalResources = [
  {
    title: "O'zbekiston Konstitutsiyasi",
    titleRu: "Конституция Узбекистана",
    description: "Fundamental rights and freedoms guaranteed by the Constitution of Uzbekistan",
    category: "Constitutional Law",
    icon: Scale,
    color: "blue",
    link: "https://lex.uz/acts/20596", // asosiy lex.uz link — tekshirib kiriting
    articles: [
      { text: "Article 25: Human dignity", url: "https://lex.uz/docs/20596#25" },
      { text: "Article 26: Legal counsel",    url: "https://lex.uz/docs/20596#26" },
      { text: "Article 27: Presumption of innocence", url: "https://lex.uz/docs/20596#27" }
    ]
  },
  {
    title: "Jinoyat-protsessual kodeksi",
    titleRu: "Уголовно-процессуальный кодекс",
    description: "Criminal procedure code governing arrests, detention, and trial procedures",
    category: "Criminal Procedure",
    icon: FileText,
    color: "purple",
    link: "https://lex.uz/acts/111460",
    articles: [
      { text: "Article 221: Detention grounds", url: "https://lex.uz/docs/111458#221" },
      { text: "Article 183-184: Search procedures", url: "https://lex.uz/docs/111458#183" },
      { text: "Article 48: Right to defense", url: "https://lex.uz/docs/111458#48" }
    ]
  },
  {
    title: "Huquq himoyasi",
    titleRu: "Правовая защита",
    description: "Legal protections and remedies available to citizens",
    category: "Legal Protection",
    icon: BookOpen,
    color: "green",
    link: "https://lex.uz/docs/-4704", 
    articles: [
      { text: "Filing complaints", url: "https://lex.uz/docs/xxxxx#filing" },
      { text: "Prosecutor oversight", url: "https://lex.uz/docs/xxxxx#prosecutor" },
      { text: "Civil remedies", url: "https://lex.uz/docs/xxxxx#civil" }
    ]
  },
  {
    title: "International Human Rights",
    titleRu: "Международные права человека",
    description: "UN conventions and international standards ratified by Uzbekistan",
    category: "International Law",
    icon: Globe,
    color: "red",
    link: "https://lex.uz/docs/-4872355",
    articles: [
      { text: "UDHR", url: "https://lex.uz/docs/36194#udhr" },
      { text: "ICCPR", url: "https://lex.uz/docs/36194#iccpr" },
      { text: "CAT Convention", url: "https://lex.uz/docs/36194#cat" }
    ]
  }
];

export default function LegalLibrary() {
  return (
    <div id="legal-library" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="h-14 w-14 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Huquqiy kutubxona / Legal Library
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Правовая библиотека • O'zbekiston qonunlari va xalqaro huquq
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {legalResources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${
                  resource.color === 'blue' ? 'from-blue-500 to-blue-600' :
                  resource.color === 'purple' ? 'from-purple-500 to-purple-600' :
                  resource.color === 'green' ? 'from-green-500 to-green-600' :
                  'from-red-500 to-red-600'
                }`}></div>

                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                      resource.color === 'blue' ? 'bg-blue-100' :
                      resource.color === 'purple' ? 'bg-purple-100' :
                      resource.color === 'green' ? 'bg-green-100' :
                      'bg-red-100'
                    }`}>
                      <Icon className={`h-6 w-6 ${
                        resource.color === 'blue' ? 'text-blue-600' :
                        resource.color === 'purple' ? 'text-purple-600' :
                        resource.color === 'green' ? 'text-green-600' :
                        'text-red-600'
                      }`} />
                    </div>

                    <div className="flex-1">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 ${
                        resource.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                        resource.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                        resource.color === 'green' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {resource.category}
                      </span>

                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {resource.titleRu}
                      </p>
                      <p className="text-gray-900 mb-4">
                        {resource.description}
                      </p>

                      <div className="space-y-2">
                        {resource.articles.map((article, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-sm text-gray-600">
                            <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" />
                            <a
                              href={article.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                              aria-label={`Open ${article.text} on lex.uz`}
                            >
                              {article.text}
                            </a>
                          </div>
                        ))}
                      </div>

                      <a
                        href={resource.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block mt-6 w-full py-2 px-4 rounded-lg font-semibold text-center transition-colors ${
                          resource.color === 'blue' ? 'bg-blue-600 hover:bg-blue-700 text-white' :
                          resource.color === 'purple' ? 'bg-purple-600 hover:bg-purple-700 text-white' :
                          resource.color === 'green' ? 'bg-green-600 hover:bg-green-700 text-white' :
                          'bg-red-600 hover:bg-red-700 text-white'
                        }`}
                        aria-label={`Open ${resource.title} on lex.uz`}
                      >
                        Read More / Ko'proq o'qish
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Need Legal Assistance?</h3>
              <p className="text-blue-100">
                Huquqiy yordam kerakmi? • Нужна юридическая помощь?
              </p>
            </div>
            <div className="space-y-2">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm text-blue-100">O'zbekiston Advokatlar Palatasi</p>
                <p className="font-semibold">+998 71 233-XX-XX</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm text-blue-100">Prokuratura / Прокуратура</p>
                <p className="font-semibold">+998 71 239-XX-XX</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
