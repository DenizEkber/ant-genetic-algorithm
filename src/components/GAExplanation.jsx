import React from 'react';
import { Heart, GitMerge, Zap } from 'lucide-react';
import CodeSnippet from './CodeSnippet.jsx';

const GAExplanation = () => {
  const gaCode = `
// Valideyn 1: [A, B, C, D, E, F]
// Valideyn 2: [C, A, F, B, D, E]

function crossover(parent1, parent2) {
  // 1. Kəsim nöqtəsini seç (məs. ilk 3 gen)
  const childPart1 = parent1.slice(0, 3); // [A, B, C]

  // 2. Qalan genləri digər valideyndən əlavə et
  const childPart2 = parent2.filter(gene => !childPart1.includes(gene));
  // parent2-dən [C, A, F, B, D, E]
  // 'A' və 'C' artıq var. 'B' də.
  // Qalır: [F, D, E]
  
  // Nəticə: [A, B, C, F, D, E]
  return childPart1.concat(childPart2);
}

function mutate(chromosome) {
  // 2 təsadüfi genin yerini dəyiş
  const [i, j] = [Math.floor(Math.random() * 6), Math.floor(Math.random() * 6)];
  
  // [A, B, C, D, E, F]
  const temp = chromosome[i];
  chromosome[i] = chromosome[j];
  chromosome[j] = temp;
  // Məs: [A, E, C, D, B, F]
  
  return chromosome;
}
`;

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6">
      {/* Sol: Qaydalar */}
      <div className="flex-1 space-y-4">
        <h3 className="text-2xl font-bold text-purple-800">🧬 Təkamülün Qaydaları</h3>
        <p className="text-gray-700">Burada hər bir "Yol" bir "Xromosom" (Gen) kimidir. Populyasiya təkamül edir:</p>
        
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="font-semibold text-lg flex items-center"><Heart size={20} className="mr-2 text-green-600" /> Qayda 1: Seçim (Selection)</h4>
          <p>Yalnız ən yaxşı (ən qısa) yollar "sağ qalır" və gələcək nəsil üçün seçilir. Pis yollar (uzun məsafə) "ölür".</p>
        </div>
        
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-lg flex items-center"><GitMerge size={20} className="mr-2 text-blue-600" /> Qayda 2: Çarpazlaşma (Crossover)</h4>
          <p>İki "valideyn" yol (məs. P1 və P2) seçilir. Onların genləri birləşdirilərək yeni bir "övlad" yol (C1) yaradılır. Məqsəd, hər iki valideynin yaxşı hissələrini götürməkdir.</p>
        </div>
        
        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
          <h4 className="font-semibold text-lg flex items-center"><Zap size={20} className="mr-2 text-red-600" /> Qayda 3: Mutasiya (Mutation)</h4>
          <p>Təsadüfiliyi qorumaq üçün bəzən bir yoldakı iki şəhərin yeri təsadüfi olaraq dəyişdirilir (məs. A-B-C → A-C-B). Bu, alqoritmin lokal minimuma "ilişib" qalmasının qarşısını alır.</p>
        </div>
      </div>

      {/* Sağ: Kod */}
      <div className="flex-1">
        <CodeSnippet codeString={gaCode} title="Simplified JS: Crossover & Mutate" />
      </div>
    </div>
  );
};

export default GAExplanation;