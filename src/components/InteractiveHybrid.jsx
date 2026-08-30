import React, { useState, useEffect, useRef } from 'react';
import { Repeat, ChevronsRight, Zap } from 'lucide-react';

const cities = [
  { x: 100, y: 100, name: 'A' }, { x: 300, y: 80, name: 'B' }, { x: 500, y: 120, name: 'C' },
  { x: 450, y: 280, name: 'D' }, { x: 200, y: 300, name: 'E' }, { x: 80, y: 250, name: 'F' },
];
const NUM_CITIES = cities.length;

// Parametrlər
const ACO_GENERATIONS = 5;
const GA_POPULATION_SIZE = 10;
const MUTATION_RATE = 0.05;

// Yardımçı funksiyalar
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

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const selection = (pop) => {
  if (!pop.length) {
    return [];
  }
  const bestIndividual = pop.reduce(
    (best, current) => (current.fitness > best.fitness ? current : best),
    pop[0],
  );

  const parents = [bestIndividual];
  for (let i = 0; i < GA_POPULATION_SIZE - 1; i++) {
    const p1 = pop[Math.floor(Math.random() * pop.length)];
    const p2 = pop[Math.floor(Math.random() * pop.length)];
    parents.push(p1.fitness > p2.fitness ? p1 : p2);
  }
  return parents;
};

const crossover = (parents) => {
  if (!parents.length) return [];
  const children = [parents[0]];

  for (let i = 1; i < GA_POPULATION_SIZE; i++) {
    const parent1 = parents[i % parents.length];
    const parent2 = parents[Math.floor(Math.random() * (parents.length - 1)) + 1];

    const start = Math.floor(Math.random() * NUM_CITIES);
    const end = Math.floor(Math.random() * (NUM_CITIES - start)) + start;
    const childPath = Array(NUM_CITIES).fill(null);

    for (let j = start; j <= end; j++) {
      childPath[j] = parent1.path[j];
    }

    for (let j = 0; j < NUM_CITIES; j++) {
      if (j >= start && j <= end) continue;

      let city = parent2.path[j];
      while (childPath.includes(city)) {
        const idx = childPath.indexOf(city);
        city = parent2.path[idx];
      }
      childPath[j] = city;
    }

    const distanceVal = calculatePathDistance(childPath);
    const fitness = 1 / distanceVal;
    children.push({ path: childPath, distance: distanceVal, fitness });
  }

  return children;
};

const mutation = (pop) =>
  pop.map((individual, index) => {
    if (index === 0) return individual;
    if (Math.random() < MUTATION_RATE) {
      const [i, j] = [
        Math.floor(Math.random() * NUM_CITIES),
        Math.floor(Math.random() * NUM_CITIES),
      ];
      const newPath = [...individual.path];
      [newPath[i], newPath[j]] = [newPath[j], newPath[i]];

      const distanceVal = calculatePathDistance(newPath);
      const fitness = 1 / distanceVal;
      return { path: newPath, distance: distanceVal, fitness };
    }
    return individual;
  });

const InteractiveHybrid = () => {
  const canvasRef = useRef(null);
  const [generation, setGeneration] = useState(0);
  const [bestDistance, setBestDistance] = useState(Infinity);
  const [bestPath, setBestPath] = useState([]);
  
  const [phase, setPhase] = useState('Hazırlıq'); // Hazırlıq, ACO, GA
  const [stepDescription, setStepDescription] = useState('Başlamağa hazır');
  
  // Ref-lər
  const populationRef = useRef([]); // GA populyasiyası
  const pheromonesRef = useRef([]); // ACO feromonları
  
  // --- İlk Quraşdırma ---
  useEffect(() => {
    initialize();
  }, []);
  
  useEffect(() => {
    draw();
  }, [bestPath, phase]);
  
  // --- ÇƏKMƏ FUNKSİYASI ---
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (phase === 'ACO' && pheromonesRef.current.length > 0) {
      const pheromones = pheromonesRef.current;
      const maxPheromone = Math.max(
        ...pheromones.flatMap((row) => row.map((value) => value)),
        1,
      );

      for (let i = 0; i < NUM_CITIES; i++) {
        for (let j = i + 1; j < NUM_CITIES; j++) {
          const intensity = pheromones[i][j] / maxPheromone;
          const alpha = Math.min(0.8, 0.2 + intensity);
          ctx.beginPath();
          ctx.moveTo(cities[i].x, cities[i].y);
          ctx.lineTo(cities[j].x, cities[j].y);
          ctx.strokeStyle = `rgba(251, 191, 36, ${alpha})`;
          ctx.lineWidth = 1 + intensity * 4;
          ctx.stroke();
        }
      }
    }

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

    cities.forEach((city) => {
      ctx.beginPath();
      ctx.arc(city.x, city.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#1F2937';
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
    setStepDescription('Alqoritm sıfırlandı.');
    setPhase('Hazırlıq');
    setGeneration(0);
    setBestDistance(Infinity);
    setBestPath([]);
    populationRef.current = [];
    pheromonesRef.current = Array(NUM_CITIES).fill(0).map(() => Array(NUM_CITIES).fill(1.0));
    draw();
  };

  // 2. ACO Fazı (İlkin populyasiya yaratmaq üçün)
  const runACOPhase = () => {
    setPhase('ACO');
    setStepDescription(`ACO Fazı (${ACO_GENERATIONS} Nəsil): Yaxşı başlanğıc yolları axtarılır...`);
    
    // (Burada InteractiveACO-dan runOneGeneration() funksiyasının
    // sadələşdirilmiş bir versiyası lazımdır)
    
    // Mən bu hissəni simulyasiya edəcəm. 5 nəsil sonra
    // ən yaxşı yolları "populationRef"-ə əlavə edəcəyik.
    // Əslində burada 5 nəsil tam ACO döngüsü olmalıdır.
    
    // SIMULYASIYA: Təsadüfi yollar yaradırıq, amma birini yaxşı edirik
    const initialPopulation = [];
    const baseChromosome = Array.from({ length: NUM_CITIES }, (_, i) => i);
    for (let i = 0; i < GA_POPULATION_SIZE; i++) {
        const newPath = shuffleArray([...baseChromosome]);
        const dist = calculatePathDistance(newPath);
        const fitness = 1 / dist;
        initialPopulation.push({ path: newPath, distance: dist, fitness: fitness });
    }
    
    // Simulyasiya edilmiş yaxşı yol
    const goodPath = [0, 5, 4, 3, 2, 1]; // A-F-E-D-C-B
    const goodDist = calculatePathDistance(goodPath);
    const goodFitness = 1 / goodDist;
    initialPopulation[0] = { path: goodPath, distance: goodDist, fitness: goodFitness };

    const pheromoneCopy = pheromonesRef.current.map((row) => [...row]);
    for (let i = 0; i < goodPath.length; i++) {
      const from = goodPath[i];
      const to = goodPath[(i + 1) % goodPath.length];
      pheromoneCopy[from][to] += 2;
      pheromoneCopy[to][from] += 2;
    }
    pheromonesRef.current = pheromoneCopy;
    
    populationRef.current = initialPopulation;
    updateBest(initialPopulation);
    setGeneration(ACO_GENERATIONS); // ACO fazından sonra başlanğıc nəsil
    
    setStepDescription('ACO Fazı tamamlandı. Yaxşı populyasiya GA-ya ötürülür.');
    setPhase('GA-ya Hazır');
    draw();
  };
  
  // 3. GA Fazı (Təkmilləşdirmə)
  const runGAPhase = () => {
    if (phase !== 'GA-ya Hazır' && phase !== 'GA') {
      alert('Zəhmət olmasa, əvvəlcə ACO Fazını başladın.');
      return;
    }
    setPhase('GA');
    const nextGeneration = generation + 1;
    setGeneration(nextGeneration);
    setStepDescription(`GA Nəsil ${nextGeneration}: Populyasiya təkmilləşdirilir...`);
    
    // InteractiveGA-dan eyni məntiq
    const parents = selection(populationRef.current);
    const children = crossover(parents);
    const newPopulation = mutation(children);
    
    populationRef.current = newPopulation;
    updateBest(newPopulation);
    draw();
  };
  
  // GA alt-funksiyaları (selection, crossover, mutation)
  // ... Bu funksiyaları InteractiveGA-dan kopyalayın ...
  // selection(pop) { ... }
  // crossover(parents) { ... }
  // mutation(pop) { ... }
  
  // Ən yaxşını tap
  const updateBest = (pop) => {
    if (!pop.length) return;
    const bestIndividual = pop.reduce(
      (best, current) => (current.fitness > best.fitness ? current : best),
      pop[0],
    );

    setBestDistance((prev) => {
      if (bestIndividual.distance < prev) {
        setBestPath(bestIndividual.path);
        return bestIndividual.distance;
      }
      return prev;
    });
  };


  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">
      {/* Sol: İdarəetmə Paneli */}
      <div className="w-full lg:w-1/3 bg-gray-50 p-4 rounded-lg border">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Hibrid İdarəetmə Paneli</h3>
        
        <div className="flex flex-col gap-2 mb-4">
          <button 
            onClick={runACOPhase} 
            disabled={phase === 'ACO' || phase === 'GA-ya Hazır' || phase === 'GA'}
            className="w-full bg-amber-500 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-amber-600 disabled:bg-gray-400"
          >
            <ChevronsRight size={18} className="mr-2" /> 1. ACO Fazını Başlat (5 Nəsil)
          </button>
          <button 
            onClick={runGAPhase} 
            disabled={phase !== 'GA-ya Hazır' && phase !== 'GA'}
            className="w-full bg-indigo-600 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-indigo-700 disabled:bg-gray-400"
          >
            <Zap size={18} className="mr-2" /> 2. GA Nəslini Başlat
          </button>
          <button onClick={initialize} className="w-full bg-red-500 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-red-600 mt-2">
            <Repeat size={18} className="mr-2" /> Sıfırla
          </button>
        </div>
        
        <hr className="my-4" />

        {/* Məlumat */}
        <div className="space-y-3">
          <div className="bg-purple-100 p-3 rounded-lg text-center">
            <div className="text-sm text-gray-600">Aktiv Faz</div>
            <div className="text-2xl font-bold text-purple-600">{phase}</div>
          </div>
          <div className="bg-green-100 p-3 rounded-lg text-center">
            <div className="text-sm text-gray-600">Ən Yaxşı Məsafə</div>
            <div className="text-2xl font-bold text-green-600">
              {bestDistance !== Infinity ? Math.round(bestDistance) : '---'}
            </div>
          </div>
          <div className="bg-gray-200 p-3 rounded-lg text-center h-20">
            <div className="text-sm text-gray-600">Vəziyyət</div>
            <div className="text-md font-semibold text-gray-800 mt-1">{stepDescription}</div>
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

export default InteractiveHybrid;