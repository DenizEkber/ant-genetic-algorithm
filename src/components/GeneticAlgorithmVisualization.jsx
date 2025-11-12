import React, { useState, useEffect, useRef } from 'react';

const GeneticAlgorithmVisualization = () => {
  const canvasRef = useRef(null);
  const [generation, setGeneration] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [population, setPopulation] = useState([]);
  const [bestFitness, setBestFitness] = useState(0);
  const [operation, setOperation] = useState('');

  // Şəhərlər
  const cities = [
    { x: 100, y: 100, name: 'A' },
    { x: 300, y: 80, name: 'B' },
    { x: 500, y: 120, name: 'C' },
    { x: 450, y: 280, name: 'D' },
    { x: 200, y: 300, name: 'E' },
    { x: 80, y: 250, name: 'F' },
  ];

  const populationSize = 8;

  // Məsafə hesabla
  const distance = (city1, city2) => {
    const dx = city1.x - city2.x;
    const dy = city1.y - city2.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  // Fitness hesabla (məsafənin tərsinə)
  const calculateFitness = (path) => {
    let totalDistance = 0;
    for (let i = 0; i < path.length - 1; i++) {
      totalDistance += distance(cities[path[i]], cities[path[i + 1]]);
    }
    totalDistance += distance(cities[path[path.length - 1]], cities[path[0]]);
    return 10000 / totalDistance; // Fitness - nə qədər kiçik məsafə, o qədər yüksək fitness
  };

  // İlkin populyasiya yarat
  const createInitialPopulation = () => {
    const newPopulation = [];
    for (let i = 0; i < populationSize; i++) {
      const path = [...Array(cities.length).keys()];
      // Shuffle
      for (let j = path.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [path[j], path[k]] = [path[k], path[j]];
      }
      const fitness = calculateFitness(path);
      newPopulation.push({ path, fitness, id: i });
    }
    newPopulation.sort((a, b) => b.fitness - a.fitness);
    return newPopulation;
  };

  // Crossover (iki valideynin genlərinin qarışması)
  const crossover = (parent1, parent2) => {
    const start = Math.floor(Math.random() * parent1.path.length);
    const end = Math.floor(Math.random() * (parent1.path.length - start)) + start;
    
    const child = new Array(parent1.path.length).fill(-1);
    for (let i = start; i <= end; i++) {
      child[i] = parent1.path[i];
    }

    let parent2Index = 0;
    for (let i = 0; i < child.length; i++) {
      if (child[i] === -1) {
        while (child.includes(parent2.path[parent2Index])) {
          parent2Index++;
        }
        child[i] = parent2.path[parent2Index];
        parent2Index++;
      }
    }

    return child;
  };

  // Mutasiya
  const mutate = (path, mutationRate = 0.1) => {
    const newPath = [...path];
    if (Math.random() < mutationRate) {
      const i = Math.floor(Math.random() * newPath.length);
      const j = Math.floor(Math.random() * newPath.length);
      [newPath[i], newPath[j]] = [newPath[j], newPath[i]];
    }
    return newPath;
  };

  // Yeni nəsil yarat
  const createNewGeneration = (currentPopulation) => {
    setOperation('Seçim və Crossover...');
    
    const newGeneration = [];
    
    // Ən yaxşı 2 fərdi saxlamaq (elitizm)
    newGeneration.push({ ...currentPopulation[0], id: 0 });
    newGeneration.push({ ...currentPopulation[1], id: 1 });

    // Qalanları crossover və mutasiya ilə yarat
    for (let i = 2; i < populationSize; i++) {
      // Valideyn seçimi (fitness-a görə)
      const parent1 = currentPopulation[Math.floor(Math.random() * (populationSize / 2))];
      const parent2 = currentPopulation[Math.floor(Math.random() * (populationSize / 2))];
      
      let childPath = crossover(parent1, parent2);
      childPath = mutate(childPath, 0.3);
      
      const fitness = calculateFitness(childPath);
      newGeneration.push({ path: childPath, fitness, id: i });
    }

    newGeneration.sort((a, b) => b.fitness - a.fitness);
    return newGeneration;
  };

  // Animasiya döngüsü
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setGeneration(prev => {
        setOperation('Yeni nəsil yaradılır...');
        
        setTimeout(() => {
          setPopulation(prevPop => {
            if (prevPop.length === 0) {
              const initial = createInitialPopulation();
              setBestFitness(initial[0].fitness);
              return initial;
            }
            
            const newGen = createNewGeneration(prevPop);
            setBestFitness(newGen[0].fitness);
            setOperation('Tamamlandı');
            
            setTimeout(() => setOperation(''), 1000);
            return newGen;
          });
        }, 500);

        if (prev >= 15) {
          setIsRunning(false);
          return prev;
        }

        return prev + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Canvas çəkmə
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (population.length === 0) return;

      // Ən yaxşı yol
      const best = population[0];
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cities[best.path[0]].x, cities[best.path[0]].y);
      for (let i = 1; i < best.path.length; i++) {
        ctx.lineTo(cities[best.path[i]].x, cities[best.path[i]].y);
      }
      ctx.lineTo(cities[best.path[0]].x, cities[best.path[0]].y);
      ctx.stroke();

      // Digər yollar (zəif)
      population.slice(1, 4).forEach((individual, idx) => {
        ctx.strokeStyle = `rgba(156, 163, 175, ${0.3 - idx * 0.1})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(cities[individual.path[0]].x, cities[individual.path[0]].y);
        for (let i = 1; i < individual.path.length; i++) {
          ctx.lineTo(cities[individual.path[i]].x, cities[individual.path[i]].y);
        }
        ctx.lineTo(cities[individual.path[0]].x, cities[individual.path[0]].y);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Şəhərlər
      cities.forEach((city, idx) => {
        ctx.fillStyle = '#3B82F6';
        ctx.beginPath();
        ctx.arc(city.x, city.y, 15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(city.name, city.x, city.y);
      });

      // Crossover animasiyası
      if (operation.includes('Crossover') && population.length >= 2) {
        const p1 = population[0];
        const p2 = population[1];
        
        // Valideynləri vurğula
        ctx.strokeStyle = 'rgba(147, 51, 234, 0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cities[p1.path[0]].x, cities[p1.path[0]].y);
        for (let i = 1; i < p1.path.length; i++) {
          ctx.lineTo(cities[p1.path[i]].x, cities[p1.path[i]].y);
        }
        ctx.stroke();

        ctx.strokeStyle = 'rgba(236, 72, 153, 0.6)';
        ctx.beginPath();
        ctx.moveTo(cities[p2.path[0]].x, cities[p2.path[0]].y);
        for (let i = 1; i < p2.path.length; i++) {
          ctx.lineTo(cities[p2.path[i]].x, cities[p2.path[i]].y);
        }
        ctx.stroke();
      }
    };

    draw();
  }, [population, cities, operation]);

  const handleStart = () => {
    setIsRunning(true);
    setGeneration(0);
    setBestFitness(0);
    setOperation('İlkin populyasiya yaradılır...');
    setPopulation(createInitialPopulation());
    setTimeout(() => setOperation(''), 1000);
  };

  const handleReset = () => {
    setIsRunning(false);
    setGeneration(0);
    setBestFitness(0);
    setPopulation([]);
    setOperation('');
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-800">
              Genetik Alqoritm - Evolusiya Prosesi
            </h3>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Ən Yaxşı Fərd</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded"></div>
                <span>Valideyn 1</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-pink-500 rounded"></div>
                <span>Valideyn 2</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {!isRunning ? (
              <button
                onClick={handleStart}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                ▶️ Başla
              </button>
            ) : (
              <button
                onClick={() => setIsRunning(false)}
                className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                ⏸️ Dayandır
              </button>
            )}
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              🔄 Sıfırla
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className="w-full border-2 border-gray-200 rounded-lg bg-gray-50"
          style={{ maxHeight: '400px' }}
        />

        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{generation}</div>
            <div className="text-sm text-gray-600">Nəsil</div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {bestFitness > 0 ? Math.round(bestFitness) : '---'}
            </div>
            <div className="text-sm text-gray-600">Fitness</div>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{population.length}</div>
            <div className="text-sm text-gray-600">Populyasiya</div>
          </div>
        </div>

        {operation && (
          <div className="mt-4 bg-indigo-50 p-3 rounded-lg text-center">
            <div className="text-lg font-semibold text-indigo-900">{operation}</div>
          </div>
        )}
      </div>

      <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
        <h4 className="font-bold text-lg mb-2 text-purple-900">🧬 Genetik Operatorlar:</h4>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <strong>1. Seçim:</strong> Ən yaxşı fərdlər sağ qalır
          </div>
          <div>
            <strong>2. Crossover:</strong> İki valideynin genləri qarışır
          </div>
          <div>
            <strong>3. Mutasiya:</strong> Təsadüfi dəyişikliklər
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneticAlgorithmVisualization;

