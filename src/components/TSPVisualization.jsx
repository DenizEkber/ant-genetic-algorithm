import React, { useState, useEffect, useRef } from 'react';

const TSPVisualization = () => {
  const canvasRef = useRef(null);
  const [step, setStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [bestDistance, setBestDistance] = useState(Infinity);
  const [ants, setAnts] = useState([]);
  const [pheromones, setPheromones] = useState([]);
  const [bestPath, setBestPath] = useState([]);

  // Şəhərlər (TSP nöqtələri)
  const cities = [
    { x: 100, y: 100, name: 'A' },
    { x: 300, y: 80, name: 'B' },
    { x: 500, y: 120, name: 'C' },
    { x: 450, y: 280, name: 'D' },
    { x: 200, y: 300, name: 'E' },
    { x: 80, y: 250, name: 'F' },
  ];

  const numAnts = 10;
  const numGenerations = 20;

  // Məsafə hesabla
  const distance = (city1, city2) => {
    const dx = city1.x - city2.x;
    const dy = city1.y - city2.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  // Ən qısa yol tap (basit həll)
  const calculateBestPath = () => {
    let minDist = Infinity;
    let best = [];
    
    // Bütün mümkün yolları yoxla (kiçik sayda şəhər üçün)
    const permute = (arr, start = 0) => {
      if (start === arr.length - 1) {
        let dist = 0;
        for (let i = 0; i < arr.length - 1; i++) {
          dist += distance(cities[arr[i]], cities[arr[i + 1]]);
        }
        dist += distance(cities[arr[arr.length - 1]], cities[arr[0]]);
        if (dist < minDist) {
          minDist = dist;
          best = [...arr];
        }
        return;
      }
      for (let i = start; i < arr.length; i++) {
        [arr[start], arr[i]] = [arr[i], arr[start]];
        permute(arr, start + 1);
        [arr[start], arr[i]] = [arr[i], arr[start]];
      }
    };

    if (cities.length <= 6) {
      permute([...Array(cities.length).keys()]);
    } else {
      // Çox şəhər üçün greedy həll
      best = [0];
      const visited = new Set([0]);
      for (let i = 1; i < cities.length; i++) {
        let nearest = -1;
        let minDist = Infinity;
        for (let j = 0; j < cities.length; j++) {
          if (!visited.has(j)) {
            const dist = distance(cities[best[best.length - 1]], cities[j]);
            if (dist < minDist) {
              minDist = dist;
              nearest = j;
            }
          }
        }
        best.push(nearest);
        visited.add(nearest);
      }
      minDist = 0;
      for (let i = 0; i < best.length - 1; i++) {
        minDist += distance(cities[best[i]], cities[best[i + 1]]);
      }
      minDist += distance(cities[best[best.length - 1]], cities[best[0]]);
    }

    return { path: best, distance: minDist };
  };

  // Ant Colony Optimization simulyasiyası
  const simulateACO = () => {
    const newAnts = [];
    const newPheromones = [];

    // Hər qarışqa üçün yol yarat
    for (let i = 0; i < numAnts; i++) {
      const path = [];
      const visited = new Set();
      let current = Math.floor(Math.random() * cities.length);
      path.push(current);
      visited.add(current);

      // Qalan şəhərləri ziyarət et
      while (visited.size < cities.length) {
        const unvisited = cities
          .map((_, idx) => idx)
          .filter(idx => !visited.has(idx));

        // Feromon və məsafəyə görə seçim
        const probabilities = unvisited.map(cityIdx => {
          const dist = distance(cities[current], cities[cityIdx]);
          const pheromone = pheromones.find(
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

      // Yolun məsafəsini hesabla
      let pathDistance = 0;
      for (let j = 0; j < path.length - 1; j++) {
        pathDistance += distance(cities[path[j]], cities[path[j + 1]]);
      }
      pathDistance += distance(cities[path[path.length - 1]], cities[path[0]]);

      newAnts.push({ path, distance: pathDistance, position: 0 });

      // Feromon burax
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

    // Feromon buxarlanması
    newPheromones.forEach(p => {
      p.level *= 0.9; // 10% buxarlanma
    });

    // Ən yaxşı yolu tap
    const bestAnt = newAnts.reduce((best, ant) => 
      ant.distance < best.distance ? ant : best
    );

    setAnts(newAnts);
    setPheromones(newPheromones);
    if (bestAnt.distance < bestDistance) {
      setBestDistance(bestAnt.distance);
      setBestPath(bestAnt.path);
    }
  };

  // Animasiya döngüsü
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setStep(prev => {
        const newStep = prev + 1;
        
        if (newStep % 3 === 0) {
          // Hər 3 addımda ACO simulyasiyası
          simulateACO();
          setGeneration(prevGen => prevGen + 1);
        }

        // Qarışqaların mövqeyini yenilə
        setAnts(prevAnts => 
          prevAnts.map(ant => ({
            ...ant,
            position: (ant.position + 0.05) % ant.path.length
          }))
        );

        if (newStep >= numGenerations * 3) {
          setIsRunning(false);
          return prev;
        }

        return newStep;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isRunning, step]);

  // Canvas çəkmə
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
        ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
        ctx.lineWidth = 3;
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

        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        
        // Qarışqa emoji
        ctx.font = '16px Arial';
        ctx.fillText('🐜', x - 8, y - 12);
      });
    };

    draw();
  }, [ants, pheromones, bestPath, cities]);

  const handleStart = () => {
    setIsRunning(true);
    setStep(0);
    setGeneration(0);
    setBestDistance(Infinity);
    setAnts([]);
    setPheromones([]);
    setBestPath([]);
    
    // İlkin simulyasiya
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
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-800">
              Travelling Salesman Problem - Addım-addım Həll
            </h3>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-amber-500 rounded"></div>
                <span>Feromon İzləri</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Ən Yaxşı Yol</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {!isRunning ? (
              <button
                onClick={handleStart}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{generation}</div>
            <div className="text-sm text-gray-600">Nəsil</div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {bestDistance !== Infinity ? Math.round(bestDistance) : '---'}
            </div>
            <div className="text-sm text-gray-600">Ən Qısa Məsafə</div>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{ants.length}</div>
            <div className="text-sm text-gray-600">Aktiv Qarışqa</div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 p-4 rounded-lg border-2 border-amber-200">
        <h4 className="font-bold text-lg mb-2 text-amber-900">📊 Alqoritm Addımları:</h4>
        <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
          <li>Qarışqalar təsadüfi yollarla başlayır</li>
          <li>Hər qarışqa yolunda feromon buraxır</li>
          <li>Qısa yollar daha çox feromon toplayır</li>
          <li>Yeni qarışqalar feromonlu yolları üstün tutur</li>
          <li>Proses təkrarlanır, optimal yol tapılır</li>
        </ol>
      </div>
    </div>
  );
};

export default TSPVisualization;

