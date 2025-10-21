import React, { useState } from 'react';
import { AlertTriangle, Camera, MapPin, Users, Shield, CheckCircle } from 'lucide-react';

export default function ReportIncident() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div id="report" className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Shikoyat qabul qilindi
            </h2>
            <p className="text-xl text-gray-600 mb-2">
              Жалоба принята • Complaint Received
            </p>
            <p className="text-gray-900 mb-8">
              Your incident report has been securely documented. Reference number:{" "}
              <strong>UZ-{Date.now().toString().slice(-8)}</strong>
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
              }}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="report" className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <AlertTriangle className="h-14 w-14 text-yellow-400" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Report Police Misconduct</h2>
          <p className="text-xl text-blue-100">
            Полицейское нарушение хабар беринг • Сообщить о нарушении
          </p>
          <div className="mt-6 inline-block bg-blue-600/30 backdrop-blur-sm rounded-full px-6 py-2">
            <p className="text-sm">
              <Shield className="inline h-4 w-4 mr-2" />
              Secure & Anonymous • Xavfsiz va anonim
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
            <div className="flex justify-between items-center mb-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-2 rounded-full mx-1 transition-all ${
                    s <= step ? 'bg-white' : 'bg-white/30'
                  }`}
                ></div>
              ))}
            </div>
            <p className="text-white text-sm text-center">
              Step {step} of 3 • Qadam {step} / 3
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 bg-gray-50 text-gray-900">
            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <MapPin className="h-6 w-6 mr-3 text-blue-600" />
                  Incident Details • Voqea tafsilotlari
                </h3>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Date of Incident • Voqea sanasi • Дата инцидента
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Time • Vaqt • Время
                  </label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Location • Manzil • Местоположение
                  </label>
                  <input
                    type="text"
                    placeholder="Toshkent, Chilonzor tumani..."
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Type of Incident • Voqea turi • Тип инцидента
                  </label>
                  <select className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                    <option>Unlawful detention / Noqonuniy hibsga olish</option>
                    <option>Excessive force / Ortiqcha kuch ishlatish</option>
                    <option>Illegal search / Noqonuniy tintuv</option>
                    <option>Verbal abuse / Og'zaki haqorat</option>
                    <option>Rights violation / Huquq buzilishi</option>
                    <option>Other / Boshqa</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <Users className="h-6 w-6 mr-3 text-purple-600" />
                  Officer Information • Xodim ma'lumotlari
                </h3>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Officer Name(s) • Xodim ismi • Имя офицера
                  </label>
                  <input
                    type="text"
                    placeholder="If known / Agar ma'lum bo'lsa"
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Badge Number(s) • Nishon raqami • Номер значка
                  </label>
                  <input
                    type="text"
                    placeholder="Badge/ID number"
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Department/Unit • Bo'lim • Подразделение
                  </label>
                  <input
                    type="text"
                    placeholder="Which police unit / Qaysi politsiya bo'limi"
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Vehicle Information • Transport ma'lumotlari
                  </label>
                  <input
                    type="text"
                    placeholder="License plate, vehicle type"
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <Camera className="h-6 w-6 mr-3 text-green-600" />
                  Additional Information • Qo'shimcha ma'lumot
                </h3>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Detailed Description • Batafsil ta'rif • Подробное описание
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Describe what happened in detail / Nima bo'lganini batafsil yozing"
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Witnesses • Guvohlar • Свидетели
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Names and contact info of witnesses"
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  ></textarea>
                </div>

                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
                  <div className="flex items-start space-x-3">
                    <Camera className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Evidence / Dalillar</p>
                      <p>
                        If you have photos, videos, or documents, save them securely. You can upload them later or provide them to your attorney.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="anonymous"
                    className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-600"
                  />
                  <label htmlFor="anonymous" className="text-sm">
                    Submit anonymously • Anonim yuborish • Отправить анонимно
                  </label>
                </div>
              </div>
            )}

            {/* Step Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                >
                  ← Back
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="ml-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="submit"
                  className="ml-auto px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center"
                >
                  <Shield className="h-5 w-5 mr-2" />
                  Submit Report
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Emergency Note */}
        <div className="mt-8 bg-red-900/50 backdrop-blur-sm border border-red-700 rounded-xl p-6">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="h-6 w-6 text-red-300 flex-shrink-0 mt-1" />
            <div className="text-red-100">
              <p className="font-semibold mb-2">Emergency Situations / Favqulodda vaziyat</p>
              <p className="text-sm">
                If you are in immediate danger, call emergency services:{" "}
                <strong>102</strong> (Police) or <strong>103</strong> (Ambulance). This form is for documenting past incidents.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
