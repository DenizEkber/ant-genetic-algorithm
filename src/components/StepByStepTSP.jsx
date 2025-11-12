import React, { useState, useEffect, useRef } from 'react';

const StepByStepTSP = () => {
  const canvasRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [bestDistance, setBestDistance] = useState(Infinity);
  const [ants, setAnts] = useState([]);
  const [pheromones, setPheromones] = useState([]);
  const [bestPath, setBestPath] = useState([]);
  const [stepDescription, setStepDescription] = useState('Başlanğıc vəziyyəti');
  const [selectedAnt, setSelectedAnt] = useState(null);

  // Daha mürəkkəb qraf - 8 şəhər
  const cities = [
    { x: 80, y: 80, name: 'A', apples: 5 },
    { x: 250, y: 60, name: 'B', apples: 3 },
    { x: 450, y: 80, name: 'C', apples: 7 },
    { x: 550, y: 200, name: 'D', apples: 4 },
    { x: 450, y: 320, name: 'E', apples: 6 },
    { x: 250, y: 340, name: 'F', apples: 2 },
    { x: 80, y: 320, name: 'G', apples: 8 },
    { x: 50, y: 200, name: 'H', apples: 3 },
  ];

  // Qrafın kənarları (edges) - hər kənarda ağırlıq var
  const edges = [
    { from: 0, to: 1, weight: 180 }, // A -> B
    { from: 0, to: 7, weight: 120 }, // A -> H
    { from: 1, to: 2, weight: 200 }, // B -> C
    { from: 1, to: 5, weight: 280 }, // B -> F
    { from: 2, to: 3, weight: 140 }, // C -> D
    { from: 2, to: 4, weight: 250 }, // C -> E
    { from: 3, to: 4, weight: 120 }, // D -> E
    { from: 4, to: 5, weight: 200 }, // E -> F
    { from: 5, to: 6, weight: 170 }, // F -> G
    { from: 6, to: 7, weight: 120 }, // G -> H
    { from: 6, to: 0, weight: 240 }, // G -> A
    { from: 7, to: 0, weight: 30 },  // H -> A (qısa yol)
    { from: 1, to: 7, weight: 200 }, // B -> H
    { from: 3, to: 5, weight: 220 }, // D -> F
  ];

  const numAnts = 6;
  const startCity = 0; // A şəhərindən başlayır

  // Məsafə hesabla (edge ağırlığından)
  const getDistance = (from, to) => {
    const edge = edges.find(
      e => (e.from === from && e.to === to) || (e.from === to && e.to === from)
    );
    return edge ? edge.weight : Infinity;
  };

  // Mümkün qonşuları tap
  const getNeighbors = (cityIndex) => {
    return edges
      .filter(e => e.from === cityIndex || e.to === cityIndex)
      .map(e => e.from === cityIndex ? e.to : e.from);
  };

  // moveAnt funksiyasını əvvəlcə təyin et
  const moveAnt = (antIndex) => {
    setAnts(prev => {
      const ant = prev[antIndex];
      if (!ant || ant.path.length >= cities.length) return prev;

      const neighbors = getNeighbors(ant.currentCity).filter(n => !ant.visited.has(n));
      if (neighbors.length === 0) {
        // Bütün şəhərlər ziyarət edilib, başlanğıca qayıt
        if (ant.currentCity !== startCity) {
          const returnDist = getDistance(ant.currentCity, startCity);
          const newAnts = [...prev];
          newAnts[antIndex] = {
            ...ant,
            path: [...ant.path, startCity],
            currentCity: startCity,
            distance: ant.distance + returnDist,
          };
          return newAnts;
        }
        return prev;
      }

      // Feromon və məsafəyə görə ehtimal hesabla
      const probabilities = neighbors.map(neighbor => {
        const dist = getDistance(ant.currentCity, neighbor);
        const pheromone = pheromones.find(
          p => (p.from === ant.currentCity && p.to === neighbor) ||
               (p.from === neighbor && p.to === ant.currentCity)
        );
        const pheromoneLevel = pheromone ? pheromone.level : 0.1;
        const alpha = 1; // Feromon təsiri
        const beta = 2; // Məsafə təsiri
        return Math.pow(pheromoneLevel, alpha) * Math.pow(1 / dist, beta);
      });

      const sum = probabilities.reduce((a, b) => a + b, 0);
      const normalized = probabilities.map(p => p / sum);
      
      let rand = Math.random();
      let selectedIdx = 0;
      for (let i = 0; i < normalized.length; i++) {
        rand -= normalized[i];
        if (rand <= 0) {
          selectedIdx = i;
          break;
        }
      }

      const nextCity = neighbors[selectedIdx];
      const dist = getDistance(ant.currentCity, nextCity);

      const newAnts = [...prev];
      newAnts[antIndex] = {
        ...ant,
        path: [...ant.path, nextCity],
        visited: new Set([...ant.visited, nextCity]),
        currentCity: nextCity,
        distance: ant.distance + dist,
        apples: ant.apples + cities[nextCity].apples,
      };
      return newAnts;
    });
  };

  // Ant Colony Optimization - addım-addım
  const steps = [
    {
      name: 'İlkin vəziyyət',
      description: 'Qarışqalar başlanğıc nöqtəsində (A) toplanır. Hər qarışqa öz yolunu tapmağa hazırdır.',
      action: () => {
        const initialAnts = Array.from({ length: numAnts }, (_, i) => ({
          id: i,
          path: [startCity],
          visited: new Set([startCity]),
          currentCity: startCity,
          distance: 0,
          apples: cities[startCity].apples,
          position: 0,
        }));
        setAnts(initialAnts);
        setStepDescription('Qarışqalar başlanğıc nöqtəsində hazırdır');
      },
    },
    {
      name: 'Qarışqalar yol seçir',
      description: 'Hər qarışqa növbəti şəhəri seçir. Feromon və məsafəyə görə ehtimal hesablanır.',
      action: () => {
        setAnts(prev => prev.map(ant => {
          if (ant.path.length < cities.length) {
            const neighbors = getNeighbors(ant.currentCity).filter(n => !ant.visited.has(n));
            if (neighbors.length > 0) {
              // Feromon və məsafəyə görə ehtimal
              const probabilities = neighbors.map(neighbor => {
                const dist = getDistance(ant.currentCity, neighbor);
                const pheromone = pheromones.find(
                  p => (p.from === ant.currentCity && p.to === neighbor) ||
                       (p.from === neighbor && p.to === ant.currentCity)
                );
                const pheromoneLevel = pheromone ? pheromone.level : 0.1;
                return Math.pow(pheromoneLevel, 1) * Math.pow(1 / dist, 2);
              });
              const sum = probabilities.reduce((a, b) => a + b, 0);
              const normalized = probabilities.map(p => p / sum);
              let rand = Math.random();
              let selectedIdx = 0;
              for (let i = 0; i < normalized.length; i++) {
                rand -= normalized[i];
                if (rand <= 0) {
                  selectedIdx = i;
                  break;
                }
              }
              const next = neighbors[selectedIdx];
              const dist = getDistance(ant.currentCity, next);
              return {
                ...ant,
                path: [...ant.path, next],
                visited: new Set([...ant.visited, next]),
                currentCity: next,
                distance: ant.distance + dist,
                apples: ant.apples + cities[next].apples,
              };
            }
          }
          return ant;
        }));
        setStepDescription('Qarışqalar növbəti şəhərləri seçir');
      },
    },
    {
      name: 'Yollar tamamlanır',
      description: 'Qarışqalar bütün şəhərləri ziyarət edir və başlanğıc nöqtəsinə qayıdır.',
      action: () => {
        setAnts(prev => prev.map(ant => {
          if (ant.path.length === cities.length && ant.currentCity !== startCity) {
            const returnDist = getDistance(ant.currentCity, startCity);
            return {
              ...ant,
              path: [...ant.path, startCity],
              currentCity: startCity,
              distance: ant.distance + returnDist,
            };
          }
          return ant;
        }));
        setStepDescription('Qarışqalar bütün şəhərləri ziyarət etdi və qayıtdı');
      },
    },
    {
      name: 'Feromon buraxılır',
      description: 'Hər qarışqa keçdiyi yolda feromon buraxır. Qısa yollar daha çox feromon alır.',
      action: () => {
        const newPheromones = [...pheromones];
        ants.forEach(ant => {
          if (ant.path.length > 1) {
            for (let i = 0; i < ant.path.length - 1; i++) {
              const from = ant.path[i];
              const to = ant.path[i + 1];
              const pheromoneAmount = 1000 / ant.distance; // Qısa yol = daha çox feromon
              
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
        });
        setPheromones(newPheromones);
        setStepDescription('Feromon izləri yaradıldı - qısa yollar daha güclü');
      },
    },
    {
      name: 'Ən yaxşı yol tapılır',
      description: 'Ən qısa məsafəli və ən çox almalı yol seçilir.',
      action: () => {
        const best = ants.reduce((best, ant) => {
          const score = ant.apples / ant.distance; // Almalar/məsafə nisbəti
          const bestScore = best.apples / best.distance;
          return score > bestScore ? ant : best;
        }, ants[0]);
        setBestPath(best.path);
        setBestDistance(best.distance);
        setStepDescription(`Ən yaxşı yol: ${best.distance.toFixed(0)} məsafə, ${best.apples} alma`);
      },
    },
    {
      name: 'Feromon buxarlanması',
      description: 'Köhnə feromon izləri tədricən buxarlanır. Yalnız güclü izlər qalır.',
      action: () => {
        setPheromones(prev => prev.map(p => ({
          ...p,
          level: p.level * 0.85, // 15% buxarlanma
        })).filter(p => p.level > 0.1));
        setStepDescription('Feromon izləri təmizlənir');
      },
    },
  ];


  // Animasiya döngüsü
  useEffect(() => {
    if (!isRunning || isPaused) return;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          const nextStep = prev + 1;
          setTimeout(() => {
            steps[nextStep].action();
            setStepDescription(steps[nextStep].description);
          }, 100);
          return nextStep;
        } else {
          // Yeni nəsil - bütün qarışqaları yenidən başlat
          setGeneration(g => g + 1);
          const initialAnts = Array.from({ length: numAnts }, (_, i) => ({
            id: i,
            path: [startCity],
            visited: new Set([startCity]),
            currentCity: startCity,
            distance: 0,
            apples: cities[startCity].apples,
            position: 0,
          }));
          setAnts(initialAnts);
          setCurrentStep(0);
          steps[0].action();
          setStepDescription(steps[0].description);
          return 0;
        }
      });
    }, 3000); // Hər addım 3 saniyə

    return () => clearInterval(interval);
  }, [isRunning, isPaused]);

  // Qarışqaların mövqeyini yenilə
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setAnts(prev => prev.map(ant => {
        if (ant.path.length > 1) {
          const progress = (ant.position + 0.02) % (ant.path.length - 1);
          return { ...ant, position: progress };
        }
        return ant;
      }));
    }, 50);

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

      // Feromon izləri
      pheromones.forEach(pheromone => {
        const city1 = cities[pheromone.from];
        const city2 = cities[pheromone.to];
        const intensity = Math.min(pheromone.level / 50, 1);
        
        ctx.strokeStyle = `rgba(245, 158, 11, ${intensity * 0.7})`;
        ctx.lineWidth = intensity * 6 + 2;
        ctx.beginPath();
        ctx.moveTo(city1.x, city1.y);
        ctx.lineTo(city2.x, city2.y);
        ctx.stroke();
      });

      // Kənarlar (edges) - ağırlıqlarla
      edges.forEach(edge => {
        const city1 = cities[edge.from];
        const city2 = cities[edge.to];
        
        // Xətt
        ctx.strokeStyle = '#E5E7EB';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(city1.x, city1.y);
        ctx.lineTo(city2.x, city2.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Ağırlıq (məsafə)
        const midX = (city1.x + city2.x) / 2;
        const midY = (city1.y + city2.y) / 2;
        ctx.fillStyle = 'white';
        ctx.fillRect(midX - 20, midY - 8, 40, 16);
        ctx.fillStyle = '#6B7280';
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${edge.weight}`, midX, midY);
      });

      // Ən yaxşı yol
      if (bestPath.length > 1) {
        ctx.strokeStyle = 'rgba(34, 197, 94, 0.9)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cities[bestPath[0]].x, cities[bestPath[0]].y);
        for (let i = 1; i < bestPath.length; i++) {
          ctx.lineTo(cities[bestPath[i]].x, cities[bestPath[i]].y);
        }
        ctx.stroke();
      }

      // Şəhərlər (nodes)
      cities.forEach((city, idx) => {
        // Dairə
        ctx.fillStyle = idx === startCity ? '#10B981' : '#3B82F6';
        ctx.beginPath();
        ctx.arc(city.x, city.y, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // Şəhər adı
        ctx.fillStyle = 'white';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(city.name, city.x, city.y - 2);
        
        // Almaların sayı
        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(`🍎${city.apples}`, city.x, city.y + 25);
      });

      // Qarışqalar
      ants.forEach((ant, idx) => {
        if (ant.path.length < 2) return;
        
        const currentIdx = Math.floor(ant.position);
        const nextIdx = Math.min(currentIdx + 1, ant.path.length - 1);
        const currentCity = cities[ant.path[currentIdx]];
        const nextCity = cities[ant.path[nextIdx]];
        const progress = ant.position - currentIdx;
        
        const x = currentCity.x + (nextCity.x - currentCity.x) * progress;
        const y = currentCity.y + (nextCity.y - currentCity.y) * progress;

        // Qarışqa
        ctx.fillStyle = selectedAnt === idx ? '#EF4444' : '#F59E0B';
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Qarışqa emoji
        ctx.font = '18px Arial';
        ctx.fillText('🐜', x - 9, y - 15);
        
        // Qarışqa nömrəsi
        ctx.fillStyle = 'white';
        ctx.font = 'bold 10px Arial';
        ctx.fillText(`${idx + 1}`, x, y + 3);
      });
    };

    draw();
  }, [ants, pheromones, bestPath, cities, edges, selectedAnt]);

  const handleStart = () => {
    setIsRunning(true);
    setIsPaused(false);
    setCurrentStep(0);
    setGeneration(0);
    setBestDistance(Infinity);
    setAnts([]);
    setPheromones([]);
    setBestPath([]);
    setStepDescription('Başlanğıc vəziyyəti');
    steps[0].action();
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setCurrentStep(0);
    setGeneration(0);
    setBestDistance(Infinity);
    setAnts([]);
    setPheromones([]);
    setBestPath([]);
    setStepDescription('Başlanğıc vəziyyəti');
  };

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1;
      steps[nextStep].action();
      setStepDescription(steps[nextStep].description);
      setCurrentStep(nextStep);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-800">
              Addım-Addım: Ant Colony Optimization
            </h3>
            <div className="text-sm text-gray-600">
              <div className="flex gap-4">
                <span>📊 Qraf: 8 şəhər, 14 yol</span>
                <span>🎯 Məqsəd: Ən çox almalı və ən qısa yolu tapmaq</span>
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
              <>
                <button
                  onClick={handlePause}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  {isPaused ? '▶️ Davam' : '⏸️ Dayandır'}
                </button>
                <button
                  onClick={handleNextStep}
                  disabled={isPaused}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  ⏭️ Növbəti Addım
                </button>
              </>
            )}
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              🔄 Sıfırla
            </button>
          </div>
        </div>

        {/* Addım izahı */}
        <div className="mb-4 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border-2 border-indigo-300">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-bold text-indigo-900 mb-1">
                Addım {currentStep + 1}/{steps.length}: {steps[currentStep]?.name || 'Başlanğıc'}
              </div>
              <div className="text-sm text-gray-700">
                {stepDescription}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-indigo-600">{generation}</div>
              <div className="text-xs text-gray-600">Nəsil</div>
            </div>
          </div>
        </div>

        {/* Addım göstəriciləri */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentStep(idx);
                step.action();
                setStepDescription(step.description);
              }}
              className={`px-3 py-1 rounded text-xs whitespace-nowrap transition-colors ${
                idx === currentStep
                  ? 'bg-indigo-600 text-white'
                  : idx < currentStep
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {idx + 1}. {step.name}
            </button>
          ))}
        </div>

        <canvas
          ref={canvasRef}
          className="w-full border-2 border-gray-200 rounded-lg bg-gray-50"
          style={{ maxHeight: '400px' }}
        />

        <div className="mt-4 grid grid-cols-4 gap-4 text-center">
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
            <div className="text-2xl font-bold text-purple-600">
              {bestPath.length > 0 ? ants.find(a => JSON.stringify(a.path) === JSON.stringify(bestPath))?.apples || 0 : '---'}
            </div>
            <div className="text-sm text-gray-600">Toplanan Almalar</div>
          </div>
          <div className="bg-amber-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-amber-600">{ants.length}</div>
            <div className="text-sm text-gray-600">Aktiv Qarışqa</div>
          </div>
        </div>
      </div>

      {/* Qarışqa məlumatları */}
      {ants.length > 0 && (
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h4 className="font-bold text-lg mb-3 text-gray-800">Qarışqa Məlumatları:</h4>
          <div className="grid grid-cols-3 gap-3">
            {ants.map((ant, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedAnt(selectedAnt === idx ? null : idx)}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedAnt === idx
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                }`}
              >
                <div className="font-bold text-sm mb-1">Qarışqa {idx + 1}</div>
                <div className="text-xs space-y-1 text-gray-600">
                  <div>Yol: {ant.path.map(i => cities[i].name).join(' → ')}</div>
                  <div>Məsafə: {Math.round(ant.distance)}</div>
                  <div>Almalar: 🍎{ant.apples}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* İzahatlar */}
      <div className="bg-amber-50 p-4 rounded-lg border-2 border-amber-200">
        <h4 className="font-bold text-lg mb-2 text-amber-900">📚 İzahatlar:</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
          <li><strong>Yaşıl dairə:</strong> Başlanğıc nöqtəsi (A)</li>
          <li><strong>Mavi dairələr:</strong> Digər şəhərlər</li>
          <li><strong>🍎 rəqəmi:</strong> Hər şəhərdəki almaların sayı</li>
          <li><strong>Xətlərdəki rəqəmlər:</strong> Yolun ağırlığı (məsafə)</li>
          <li><strong>Sarı xətlər:</strong> Feromon izləri (nə qədər qalın, o qədər güclü)</li>
          <li><strong>Yaşıl xətt:</strong> Ən yaxşı tapılmış yol</li>
          <li><strong>Qarışqa üzərinə klik:</strong> Onun yolunu vurğula</li>
        </ul>
      </div>
    </div>
  );
};

export default StepByStepTSP;

