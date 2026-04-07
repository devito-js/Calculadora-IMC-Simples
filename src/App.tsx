/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, Info, RefreshCw, ChevronRight, Scale, Ruler } from 'lucide-react';

interface BMICategory {
  label: string;
  min: number;
  max: number;
  color: string;
  description: string;
}

const categories: BMICategory[] = [
  { label: 'Abaixo do peso', min: 0, max: 18.5, color: 'text-blue-500 bg-blue-50', description: 'Você está abaixo do peso ideal. É importante consultar um nutricionista.' },
  { label: 'Peso normal', min: 18.5, max: 25, color: 'text-green-500 bg-green-50', description: 'Parabéns! Você está no seu peso ideal. Continue mantendo hábitos saudáveis.' },
  { label: 'Sobrepeso', min: 25, max: 30, color: 'text-yellow-500 bg-yellow-50', description: 'Você está levemente acima do peso. Atenção à sua dieta e atividades físicas.' },
  { label: 'Obesidade Grau I', min: 30, max: 35, color: 'text-orange-500 bg-orange-50', description: 'Sinal de alerta. Procure orientação médica para evitar complicações de saúde.' },
  { label: 'Obesidade Grau II', min: 35, max: 40, color: 'text-red-500 bg-red-50', description: 'Risco elevado. É fundamental buscar acompanhamento profissional especializado.' },
  { label: 'Obesidade Grau III', min: 40, max: Infinity, color: 'text-purple-600 bg-purple-50', description: 'Risco severo. Procure ajuda médica imediata para um plano de saúde estruturado.' },
];

export default function App() {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<BMICategory | null>(null);

  useEffect(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (w > 0 && h > 0) {
      // BMI = weight (kg) / (height (m) * height (m))
      // If height is entered in cm (e.g. 175), convert to m (1.75)
      const heightInMeters = h > 3 ? h / 100 : h;
      const calculatedBmi = w / (heightInMeters * heightInMeters);
      setBmi(calculatedBmi);

      const cat = categories.find(c => calculatedBmi >= c.min && calculatedBmi < c.max) || categories[categories.length - 1];
      setCategory(cat);
    } else {
      setBmi(null);
      setCategory(null);
    }
  }, [weight, height]);

  const reset = () => {
    setWeight('');
    setHeight('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
      >
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Calculator className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Calculadora de IMC</h1>
          </div>
          <p className="text-indigo-100 text-sm">Descubra seu Índice de Massa Corporal em segundos.</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Inputs */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Scale className="w-4 h-4 text-indigo-500" />
                Peso (kg)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Ex: 75.5"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-lg font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-indigo-500" />
                Altura (m ou cm)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Ex: 1.75 ou 175"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-lg font-medium"
                />
              </div>
            </div>
          </div>

          {/* Result Area */}
          <div className="min-h-[200px] flex flex-col items-center justify-center relative">
            <AnimatePresence mode="wait">
              {bmi && category ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="w-full space-y-6 text-center"
                >
                  <div className="space-y-1">
                    <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">Seu IMC</span>
                    <div className="text-5xl font-black text-slate-900">
                      {bmi.toFixed(1)}
                    </div>
                  </div>

                  <div className={`inline-block px-4 py-2 rounded-full font-bold text-sm ${category.color}`}>
                    {category.label}
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex gap-3 text-left"
                  >
                    <Info className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {category.description}
                    </p>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center space-y-4"
                >
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-slate-200">
                    <Scale className="w-8 h-8 text-slate-300" />
                  </div>
                  <p className="text-slate-400 text-sm max-w-[200px]">
                    Insira seu peso e altura para ver o resultado.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={reset}
              className="flex-1 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Limpar
            </button>
            <button
              disabled={!bmi}
              className="flex-[2] px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
            >
              Ver Detalhes
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Ideal</p>
              <p className="text-xs font-semibold text-slate-600">18.5 - 24.9</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Fórmula</p>
              <p className="text-xs font-semibold text-slate-600">Peso / Altura²</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
