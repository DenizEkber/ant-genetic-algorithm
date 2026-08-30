import React, { useState, useEffect, useRef } from 'react';
import { Play, Repeat, Heart, GitMerge, Zap } from 'lucide-react';

// Parametrlər
const POPULATION_SIZE = 10;
const MUTATION_RATE = 0.05;

const cities = [
  { x: 100, y: 100, name: 'A' },
  { x: 300, y: 80, name: 'B' },
  { x: 500, y: 120, name: 'C' },
  { x: 450, y: 280, name: 'D' },
  { x: 200, y: 300, name: 'E' },
  { x: 80, y: 250, name: 'F' },
];
const NUM_CITIES = cities.length;

// HESABLAMA FUNKSİYALARI
const distance = (city1, city2) => {
  const dx = city1.x - city2.x;
  const dy = city1.y - city2.y;
  return Math.sqrt(dx * dx + dy * dy);
};

const calculatePathDistance = (path) => {
  let dist = 0;
  for (let i = 0; i < path.length - 1; i++) {
    dist += distance(cities[path[i]], cities[path[i + 1]]);
  }
  dist += distance(cities[path[path.length - 1]], cities[path[0]]);
  return dist;
};

// Təsadüfi qarışdırma (Fisher-Yates)
const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

// ƏSAS KOMPONENT
const InteractiveGA = () => {
  const canvasRef = useRef(null);
  const [generation, setGeneration] = useState(0);
  const [bestFitness, setBestFitness] = useState(0);
  const [bestPath, setBestPath] = useState([]);
  
  // State-lər
  const [population, setPopulation] = useState([]);
  const [stepDescription, setStepDescription] = useState('Başlamağa hazır');
  const [operationHighlight, setOperationHighlight] = useState(''); // 'selection', 'crossover', 'mutation'

  // --- İlk Quraşdırma ---
  useEffect(() => {
    initialize();
  }, []);
  
  // Population dəyişdikdə yenidən çək
  useEffect(() => {
    draw();
  }, [population, bestPath]);
  
  // --- ÇƏKMƏ FUNKSİYASI ---
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Bütün yolları çək (solğun)
    population.forEach(individual => {
      ctx.beginPath();
      ctx.moveTo(cities[individual.path[0]].x, cities[individual.path[0]].y);
      for (let i = 1; i < individual.path.length; i++) {
        ctx.lineTo(cities[individual.path[i]].x, cities[individual.path[i]].y);
      }
      ctx.lineTo(cities[individual.path[0]].x, cities[individual.path[0]].y);
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)'; // Çox solğun
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Ən yaxşı yolu çək (yaşıl)
    if (bestPath.length > 0) {
      ctx.beginPath();
      ctx.moveTo(cities[bestPath[0]].x, cities[bestPath[0]].y);
      for (let i = 1; i < bestPath.length; i++) {
        ctx.lineTo(cities[bestPath[i]].x, cities[bestPath[i]].y);
      }
      ctx.lineTo(cities[bestPath[0]].x, cities[bestPath[0]].y);
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // Şəhərlər
    cities.forEach((city, index) => {
      ctx.beginPath();
      ctx.arc(city.x, city.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#3B82F6';
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(city.name, city.x, city.y);
    });
  };

  // --- ALQORİTM FUNKSİYALARI ---

  // 1. Başlanğıc
  const initialize = () => {
    setStepDescription('İlkin populyasiya yaradılır...');
    setOperationHighlight('');
    setGeneration(0);
    setBestFitness(0);
    setBestPath([]);
    
    const initialPopulation = [];
    const baseChromosome = Array.from({ length: NUM_CITIES }, (_, i) => i);
    
    for (let i = 0; i < POPULATION_SIZE; i++) {
      const newPath = shuffleArray([...baseChromosome]);
      const distance = calculatePathDistance(newPath);
      const fitness = 1 / distance;
      initialPopulation.push({ path: newPath, distance, fitness });
    }
    
    setPopulation(initialPopulation);
    updateBest(initialPopulation);
  };
  
  // Ən yaxşını tap
  const updateBest = (pop) => {
    const bestIndividual = pop.reduce((best, current) => 
      (current.fitness > best.fitness ? current : best), pop[0]
    );
    if (bestIndividual.fitness > bestFitness) {
      setBestFitness(bestIndividual.fitness);
      setBestPath(bestIndividual.path);
    }
  };

  // 2. Növbəti Nəsil (Bütün addımlar bir yerdə)
  const runNextGeneration = () => {
    setOperationHighlight('');
    setStepDescription(`Nəsil ${generation + 1}: Təkamül başlayır...`);
    
    // 2.1. Seçim (Selection) - Turnir seçimi
    setOperationHighlight('selection');
    setStepDescription('Ən yaxşı valideynlər seçilir...');
    const parents = selection(population);
    
    // 2.2. Çarpazlaşma (Crossover)
    setTimeout(() => {
      setOperationHighlight('crossover');
      setStepDescription('Yeni nəsil yaradılır (crossover)...');
      const children = crossover(parents);
      
      // 2.3. Mutasiya (Mutation)
      setTimeout(() => {
        setOperationHighlight('mutation');
        setStepDescription('Təsadüfi mutasiyalar tətbiq edilir...');
        const newPopulation = mutation(children);
        
        // Nəticə
        setPopulation(newPopulation);
        updateBest(newPopulation);
        setGeneration(g => g + 1);
        
        setTimeout(() => {
           setOperationHighlight('');
           setStepDescription(`Nəsil ${generation + 1} tamamlandı.`);
        }, 300);
      }, 500); // 0.5 saniyə gözlə
    }, 500); // 0.5 saniyə gözlə
  };
  
  // Alt-funksiyalar
  const selection = (pop) => {
    // "Elitism" - ən yaxşını birbaşa saxlayaq
    const bestIndividual = pop.reduce((best, current) => 
      (current.fitness > best.fitness ? current : best), pop[0]
    );
    
    const parents = [bestIndividual]; // Elit
    
    // Turnir
    for (let i = 0; i < POPULATION_SIZE - 1; i++) {
      const p1 = pop[Math.floor(Math.random() * POPULATION_SIZE)];
      const p2 = pop[Math.floor(Math.random() * POPULATION_SIZE)];
      parents.push(p1.fitness > p2.fitness ? p1 : p2);
    }
    return parents;
  };

  const crossover = (parents) => {
    const children = [];
    // Elit (ilk valideyn) birbaşa keçir
    children.push(parents[0]); 
    
    for (let i = 1; i < POPULATION_SIZE; i++) {
      const parent1 = parents[i];
      const parent2 = parents[Math.floor(Math.random() * (POPULATION_SIZE - 1)) + 1]; // Digər valideyn
      
      // PMX Crossover (Partially Mapped Crossover)
      const start = Math.floor(Math.random() * NUM_CITIES);
      const end = Math.floor(Math.random() * (NUM_CITIES - start)) + start;
      const childPath = Array(NUM_CITIES).fill(null);
      
      // 1. Valideyn 1-dən parçanı köçür
      for (let j = start; j <= end; j++) {
        childPath[j] = parent1.path[j];
      }
      
      // 2. Valideyn 2-dən qalanları köçür
      for (let j = 0; j < NUM_CITIES; j++) {
        if (j >= start && j <= end) continue; // Bu hissə artıq doludur
        
        let city = parent2.path[j];
        while (childPath.includes(city)) { // Əgər şəhər artıq varsa, xəritələmə et
          const indexInChild = childPath.indexOf(city);
          city = parent2.path[indexInChild];
        }
        childPath[j] = city;
      }
      
      const distance = calculatePathDistance(childPath);
      const fitness = 1 / distance;
      children.push({ path: childPath, distance, fitness });
    }
    return children;
  };

  const mutation = (pop) => {
    return pop.map((individual, i) => {
      if (i === 0) return individual; // Eliti mutasiya etmə
      
      if (Math.random() < MUTATION_RATE) {
        // Swap mutasiyası
        const [idx1, idx2] = [Math.floor(Math.random() * NUM_CITIES), Math.floor(Math.random() * NUM_CITIES)];
        const newPath = [...individual.path];
        [newPath[idx1], newPath[idx2]] = [newPath[idx2], newPath[idx1]]; // Swap
        
        const distance = calculatePathDistance(newPath);
        const fitness = 1 / distance;
        return { path: newPath, distance, fitness };
      }
      return individual;
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">
      {/* Sol: İdarəetmə Paneli */}
      <div className="w-full lg:w-1/3 bg-gray-50 p-4 rounded-lg border">
        <h3 className="text-xl font-bold mb-4 text-gray-800">GA İdarəetmə Paneli</h3>
        
        <div className="flex gap-2 mb-4">
          <button onClick={runNextGeneration} className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-indigo-700">
            <Play size={18} className="mr-2" /> 1 Nəsil İrəli
          </button>
          <button onClick={initialize} className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-red-600">
            <Repeat size={18} className="mr-2" /> Sıfırla
          </button>
        </div>
        
        <hr className="my-4" />

        {/* Məlumat */}
        <div className="space-y-3">
          <div className="bg-blue-100 p-3 rounded-lg text-center">
            <div className="text-sm text-gray-600">Nəsil</div>
            <div className="text-2xl font-bold text-blue-600">{generation}</div>
          </div>
          <div className="bg-green-100 p-3 rounded-lg text-center">
            <div className="text-sm text-gray-600">Ən Yaxşı Məsafə</div>
            <div className="text-2xl font-bold text-green-600">
              {bestFitness > 0 ? Math.round(1 / bestFitness) : '---'}
            </div>
          </div>
          <div className="bg-gray-200 p-3 rounded-lg text-center h-24">
            <div className="text-sm text-gray-600">Vəziyyət</div>
            <div className="text-md font-semibold text-gray-800 mt-1">{stepDescription}</div>
            {/* Vizual indikator */}
            <div className="flex justify-center gap-2 mt-2">
                <div className={`p-2 rounded ${operationHighlight === 'selection' ? 'bg-green-500' : 'bg-gray-300'}`}><Heart size={16} /></div>
                <div className={`p-2 rounded ${operationHighlight === 'crossover' ? 'bg-blue-500' : 'bg-gray-300'}`}><GitMerge size={16} /></div>
                <div className={`p-2 rounded ${operationHighlight === 'mutation' ? 'bg-red-500' : 'bg-gray-300'}`}><Zap size={16} /></div>
            </div>
          </div>
        </div>
      </div>

      {/* Sağ: Vizualizasiya */}
      <div className="flex-1">
        <canvas ref={canvasRef} width="600" height="400" className="bg-white border-2 border-gray-300 rounded-lg"></canvas>
      </div>
    </div>
  );
};

export default InteractiveGA;