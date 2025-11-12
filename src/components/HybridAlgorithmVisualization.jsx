import React, { useState, useEffect, useRef } from 'react';

const HybridAlgorithmVisualization = () => {
  const canvasRef = useRef(null);
  const [step, setStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [bestDistance, setBestDistance] = useState(Infinity);
  const [ants, setAnts] = useState([]);
  const [pheromones, setPheromones] = useState([]);
  const [bestPath, setBestPath] = useState([]);
  const [phase, setPhase] = useState('ACO'); // 'ACO' or 'GA'

  const cities = [
    { x: 100, y: 100, name: 'A' },
    { x: 300, y: 80, name: 'B' },
    { x: 500, y: 120, name: 'C' },
    { x: 450, y: 280, name: 'D' },
    { x: 200, y: 300, name: 'E' },
    { x: 80, y: 250, name: 'F' },
  ];

  const numAnts = 8;
  const numGenerations = 15;

  const distance = (city1, city2) => {
    const dx = city1.x - city2.x;
    const dy = city1.y - city2.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const calculateFitness = (path) => {
    let totalDistance = 0;
    for (let i = 0; i < path.length - 1; i++) {
      totalDistance += distance(cities[path[i]], cities[path[i + 1]]);
    }
    totalDistance += distance(cities[path[path.length - 1]], cities[path[0]]);
    return 10000 / totalDistance;
  };

  // ACO fazası
  const simulateACO = () => {
    setPhase('ACO');
    const newAnts = [];
    const newPheromones = [...pheromones];

    for (let i = 0; i < numAnts; i++) {
      const path = [];
      const visited = new Set();
      let current = Math.floor(Math.random() * cities.length);
      path.push(current);
      visited.add(current);

      while (visited.size < cities.length) {
        const unvisited = cities
          .map((_, idx) => idx)
          .filter(idx => !visited.has(idx));

        const probabilities = unvisited.map(cityIdx => {
          const dist = distance(cities[current], cities[cityIdx]);
          const pheromone = newPheromones.find(
            p => (p.from === current && p.to === cityIdx) || 
                 (p.from === cityIdx && p.to === current)
          );
          const pheromoneLevel = pheromone ? pheromone.level : 0.1;
          return Math.pow(pheromoneLevel, 1) * Math.pow(1 / dist, 2);
        });

        const sum = probabilities.reduce((a, b) => a + b, 0);
        const normalized = probabilities.map(p => p / sum);
        
        let rand = Math.random();
        let selectedIdx = 0;
        for (let j = 0; j < normalized.length; j++) {
          rand -= normalized[j];
          if (rand <= 0) {
            selectedIdx = j;
            break;
          }
        }

        current = unvisited[selectedIdx];
        path.push(current);
        visited.add(current);
      }

      let pathDistance = 0;
      for (let j = 0; j < path.length - 1; j++) {
        pathDistance += distance(cities[path[j]], cities[path[j + 1]]);
      }
      pathDistance += distance(cities[path[path.length - 1]], cities[path[0]]);

      newAnts.push({ path, distance: pathDistance, position: 0, fitness: calculateFitness(path) });

      const pheromoneAmount = 100 / pathDistance;
      for (let j = 0; j < path.length; j++) {
        const from = path[j];
        const to = path[(j + 1) % path.length];
        const existing = newPheromones.find(
          p => (p.from === from && p.to === to) || (p.from === to && p.to === from)
        );
        if (existing) {
          existing.level += pheromoneAmount;
        } else {
          newPheromones.push({ from, to, level: pheromoneAmount });
        }
      }
    }

    newPheromones.forEach(p => {
      p.level *= 0.9;
    });

    const bestAnt = newAnts.reduce((best, ant) => 
      ant.distance < best.distance ? ant : best
    );

    setAnts(newAnts);
    setPheromones(newPheromones);
    if (bestAnt.distance < bestDistance) {
      setBestDistance(bestAnt.distance);
      setBestPath(bestAnt.path);
    }

    return newAnts;
  };

  // GA fazası
  const simulateGA = (acoPopulation) => {
    setPhase('GA');
    const sorted = [...acoPopulation].sort((a, b) => b.fitness - a.fitness);
    
    // Crossover
    const crossover = (p1, p2) => {
      const start = Math.floor(Math.random() * p1.path.length);
      const end = Math.floor(Math.random() * (p1.path.length - start)) + start;
      const child = new Array(p1.path.length).fill(-1);
      for (let i = start; i <= end; i++) {
        child[i] = p1.path[i];
      }
      let p2Index = 0;
      for (let i = 0; i < child.length; i++) {
        if (child[i] === -1) {
          while (child.includes(p2.path[p2Index])) {
            p2Index++;
          }
          child[i] = p2.path[p2Index];
          p2Index++;
        }
      }
      return child;
    };

    const mutate = (path) => {
      const newPath = [...path];
      if (Math.random() < 0.3) {
        const i = Math.floor(Math.random() * newPath.length);
        const j = Math.floor(Math.random() * newPath.length);
        [newPath[i], newPath[j]] = [newPath[j], newPath[i]];
      }
      return newPath;
    };

    const newGeneration = [sorted[0], sorted[1]]; // Elitizm

    for (let i = 2; i < numAnts; i++) {
      const parent1 = sorted[Math.floor(Math.random() * (numAnts / 2))];
      const parent2 = sorted[Math.floor(Math.random() * (numAnts / 2))];
      let childPath = crossover(parent1, parent2);
      childPath = mutate(childPath);
      const fitness = calculateFitness(childPath);
      const distance = 10000 / fitness;
      newGeneration.push({ path: childPath, distance, fitness, position: 0 });
    }

    newGeneration.sort((a, b) => b.fitness - a.fitness);
    const best = newGeneration[0];
    
    if (best.distance < bestDistance) {
      setBestDistance(best.distance);
      setBestPath(best.path);
    }

    setAnts(newGeneration);
    return newGeneration;
  };

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setStep(prev => {
        const newStep = prev + 1;
        
        if (newStep % 4 === 0) {
          // ACO fazası
          const acoResult = simulateACO();
          setTimeout(() => {
            // GA fazası
            simulateGA(acoResult);
            setGeneration(prevGen => prevGen + 1);
          }, 1000);
        }

        setAnts(prevAnts => 
          prevAnts.map(ant => ({
            ...ant,
            position: (ant.position + 0.05) % ant.path.length
          }))
        );

        if (newStep >= numGenerations * 4) {
          setIsRunning(false);
          return prev;
        }

        return newStep;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isRunning, step]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Feromon izləri
      pheromones.forEach(pheromone => {
        const city1 = cities[pheromone.from];
        const city2 = cities[pheromone.to];
        const intensity = Math.min(pheromone.level / 10, 1);
        
        ctx.strokeStyle = `rgba(245, 158, 11, ${intensity * 0.6})`;
        ctx.lineWidth = intensity * 5 + 1;
        ctx.beginPath();
        ctx.moveTo(city1.x, city1.y);
        ctx.lineTo(city2.x, city2.y);
        ctx.stroke();
      });

      // Ən yaxşı yol
      if (bestPath.length > 0) {
        ctx.strokeStyle = phase === 'GA' ? 'rgba(147, 51, 234, 0.9)' : 'rgba(34, 197, 94, 0.8)';
        ctx.lineWidth = 4;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(cities[bestPath[0]].x, cities[bestPath[0]].y);
        for (let i = 1; i < bestPath.length; i++) {
          ctx.lineTo(cities[bestPath[i]].x, cities[bestPath[i]].y);
        }
        ctx.lineTo(cities[bestPath[0]].x, cities[bestPath[0]].y);
        ctx.stroke();
      }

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

      // Qarışqalar
      ants.forEach(ant => {
        if (ant.path.length === 0) return;
        const currentIdx = Math.floor(ant.position);
        const nextIdx = (currentIdx + 1) % ant.path.length;
        const currentCity = cities[ant.path[currentIdx]];
        const nextCity = cities[ant.path[nextIdx]];
        const progress = ant.position - currentIdx;
        
        const x = currentCity.x + (nextCity.x - currentCity.x) * progress;
        const y = currentCity.y + (nextCity.y - currentCity.y) * progress;

        ctx.fillStyle = phase === 'GA' ? '#A855F7' : '#EF4444';
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.font = '16px Arial';
        ctx.fillText(phase === 'GA' ? '🧬' : '🐜', x - 8, y - 12);
      });
    };

    draw();
  }, [ants, pheromones, bestPath, cities, phase]);

  const handleStart = () => {
    setIsRunning(true);
    setStep(0);
    setGeneration(0);
    setBestDistance(Infinity);
    setAnts([]);
    setPheromones([]);
    setBestPath([]);
    setPhase('ACO');
    setTimeout(() => simulateACO(), 100);
  };

  const handleReset = () => {
    setIsRunning(false);
    setStep(0);
    setGeneration(0);
    setBestDistance(Infinity);
    setAnts([]);
    setPheromones([]);
    setBestPath([]);
    setPhase('ACO');
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-800">
              Hibrid Alqoritm: ACO + GA Birlikdə
            </h3>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-amber-500 rounded"></div>
                <span>Feromon (ACO)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded"></div>
                <span>Genetik (GA)</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {!isRunning ? (
              <button
                onClick={handleStart}
                className="px-4 py-2 bg-gradient-to-r from-amber-600 to-purple-600 text-white rounded-lg hover:from-amber-700 hover:to-purple-700 transition-colors"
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

        <div className="mb-4 bg-gradient-to-r from-amber-50 to-purple-50 p-3 rounded-lg border-2 border-indigo-300">
          <div className="text-center">
            <div className="text-lg font-bold text-indigo-900">
              Hazırkı Faz: <span className="text-2xl">{phase === 'ACO' ? '🐜 ACO' : '🧬 GA'}</span>
            </div>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className="w-full border-2 border-gray-200 rounded-lg bg-gray-50"
          style={{ maxHeight: '400px' }}
        />

        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="bg-amber-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-amber-600">{generation}</div>
            <div className="text-sm text-gray-600">Nəsil</div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {bestDistance !== Infinity ? Math.round(bestDistance) : '---'}
            </div>
            <div className="text-sm text-gray-600">Ən Qısa Məsafə</div>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{phase}</div>
            <div className="text-sm text-gray-600">Aktiv Faz</div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-purple-50 p-4 rounded-lg border-2 border-indigo-200">
        <h4 className="font-bold text-lg mb-2 text-indigo-900">🔄 Hibrid İş Prinsipi:</h4>
        <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
          <li><strong>ACO Fazı:</strong> Qarışqalar feromon buraxaraq yollar tapır</li>
          <li><strong>GA Fazı:</strong> Ən yaxşı yollar seçilir, crossover və mutasiya tətbiq olunur</li>
          <li><strong>Yeniləmə:</strong> Yeni nəsil ACO ilə yenidən işləyir</li>
          <li><strong>Təkrar:</strong> Optimal həll tapılana qədər proses davam edir</li>
        </ol>
      </div>
    </div>
  );
};

export default HybridAlgorithmVisualization;

