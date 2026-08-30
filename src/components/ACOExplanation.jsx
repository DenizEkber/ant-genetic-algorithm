import React from 'react';
import { Zap, Percent, ChevronsRight, Wind } from 'lucide-react';
import CodeSnippet from './CodeSnippet.jsx';

const ACOExplanation = () => {
  const acoCode = `
function selectNextCity(ant, pheromones, cities) {
  const currentCity = ant.path[ant.path.length - 1];
  const probabilities = [];
  let totalProbability = 0;

  // Hələ ziyarət edilməyib?
  const unvisitedCities = cities.filter((_, i) => !ant.path.includes(i));

  unvisitedCities.forEach(cityIndex => {
    const pheromone = Math.pow(pheromones[currentCity][cityIndex], ALPHA);
    const heuristic = Math.pow(1 / distance(cities[currentCity], cities[cityIndex]), BETA);
    
    const prob = pheromone * heuristic;
    probabilities.push({ city: cityIndex, prob });
    totalProbability += prob;
  });

  // Ehtimalı ən yüksək olanı seç (və ya rulet)
  const randomChoice = Math.random() * totalProbability;
  let cumulativeProb = 0;
  for (const p of probabilities) {
    cumulativeProb += p.prob;
    if (randomChoice <= cumulativeProb) {
      return p.city;
    }
  }
}
`;

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6">
      {/* Sol: Qaydalar */}
      <div className="flex-1 space-y-4">
        <h3 className="text-2xl font-bold text-amber-800">🐜 Qarışqanın "Düşüncə" Qaydaları</h3>
        <p className="text-gray-700">Qarışqa "kor"dur. O, sadə qaydalara əməl edir:</p>
        
        <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
          <h4 className="font-semibold text-lg flex items-center"><Zap size={20} className="mr-2 text-amber-600" /> Qayda 1: Feromon Cəlbi</h4>
          <p>Qarışqa, digər qarışqaların daha əvvəl buraxdığı **güclü feromon (qoxu) izi** olan yolları seçməyə üstünlük verir.</p>
        </div>
        
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-lg flex items-center"><Percent size={20} className="mr-2 text-blue-600" /> Qayda 2: Məsafə (Hevristik)</h4>
          <p>Əgər iki yolun feromonu eynidirsə, qarışqa həmişə **daha qısa** olan yolu seçir. Uzaqdakı şəhərə getmək ehtimalı azdır.</p>
        </div>
        
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="font-semibold text-lg flex items-center"><ChevronsRight size={20} className="mr-2 text-green-600" /> Qayda 3: Feromon Buraxmaq</h4>
          <p>Yolu tamamlayan hər qarışqa, getdiyi yola feromon buraxır. **Daha qısa yol = daha güclü feromon.**</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h4 className="font-semibold text-lg flex items-center"><Wind size={20} className="mr-2 text-gray-500" /> Qayda 4: Buxarlanma</h4>
          <p>Feromonlar zamanla buxarlanır. Bu, köhnə və pis yolların unudulmasına kömək edir.</p>
        </div>
      </div>

      {/* Sağ: Kod */}
      <div className="flex-1">
        <CodeSnippet codeString={acoCode} title="Simplified JS: selectNextCity()" />
      </div>
    </div>
  );
};

export default ACOExplanation;