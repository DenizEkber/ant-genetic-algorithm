import React, { useState, useEffect, useRef } from 'react';
import { Play, SkipForward, FastForward, Repeat, Send } from 'lucide-react';

// Dəyişməyən parametrlər
const NUM_ANTS = 10;
const ALPHA = 1.0; // Feromonun təsiri
const BETA = 2.0;  // Məsafənin təsiri
const EVAPORATION_RATE = 0.1;
const PHEROMONE_DEPOSIT = 100;

const cities = [
  { x: 100, y: 100, name: 'A' },
  { x: 300, y: 80, name: 'B' },
  { x: 500, y: 120, name: 'C' },
  { x: 450, y: 280, name: 'D' },
  { x: 200, y: 300, name: 'E' },
  { x: 80, y: 250, name: 'F' },
];
const NUM_CITIES = cities.length;

// HESABLAMA FUNKSİYALARI (Komponent xaricində qala bilər)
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
  dist += distance(cities[path[path.length - 1]], cities[path[0]]); // Qayıdış
  return dist;
};

// ƏSAS KOMPONENT
const InteractiveACO = () => {
  const canvasRef = useRef(null);
  const [generation, setGeneration] = useState(0);
  const [bestDistance, setBestDistance] = useState(Infinity);
  const [bestPath, setBestPath] = useState([]);
  
  // Alqoritmin vəziyyətini saxlamaq üçün "ref" istifadə edirik ki, renderə səbəb olmasın
  const pheromonesRef = useRef([]);
  const antsRef = useRef([]);
  
  const [antPaths, setAntPaths] = useState([]); // Yalnız çəkmək üçün
  const [stepDescription, setStepDescription] = useState('Başlamağa hazır');

  // --- İLK QURAŞDIRMA ---
  useEffect(() => {
    initialize();
    draw(); // Yalnız ilkin vəziyyəti çək
  }, []);
  
  // --- ÇƏKMƏ FUNKSİYASI ---
  // Bu funksiya indi yalnız state-də olanı çəkir
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Feromonları çək (solğun)
    const pheromones = pheromonesRef.current;
    if (pheromones.length > 0) {
      const maxPheromone = Math.max(...pheromones.flat());
      for (let i = 0; i < NUM_CITIES; i++) {
        for (let j = i + 1; j < NUM_CITIES; j++) {
          const p = pheromones[i][j] / maxPheromone;
          ctx.beginPath();
          ctx.moveTo(cities[i].x, cities[i].y);
          ctx.lineTo(cities[j].x, cities[j].y);
          ctx.strokeStyle = `rgba(255, 0, 0, ${p * 0.5})`;
          ctx.lineWidth = p * 4 + 0.5;
          ctx.stroke();
        }
      }
    }
    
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

    // Qarışqa yollarını çək (mavi, müvəqqəti)
    antPaths.forEach(path => {
       ctx.beginPath();
       ctx.moveTo(cities[path[0]].x, cities[path[0]].y);
       for (let i = 1; i < path.length; i++) {
          ctx.lineTo(cities[path[i]].x, cities[path[i]].y);
       }
       ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
       ctx.lineWidth = 1.5;
       ctx.stroke();
    });

    // Şəhərləri çək
    cities.forEach((city, index) => {
      ctx.beginPath();
      ctx.arc(city.x, city.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = (bestPath[0] === index) ? '#10B981' : '#3B82F6';
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(city.name, city.x, city.y);
    });
  };

  // --- ALQORİTM FUNKSİYALARI (ADDIM-ADDIM) ---

  // 1. Başlanğıc
  const initialize = () => {
    setStepDescription('Alqoritm sıfırlandı');
    setGeneration(0);
    setBestDistance(Infinity);
    setBestPath([]);
    setAntPaths([]);
    
    // Feromonları ilkin dəyərə gətir
    const initialPheromones = Array(NUM_CITIES).fill(0).map(() => Array(NUM_CITIES).fill(1.0));
    pheromonesRef.current = initialPheromones;
    
    antsRef.current = [];
    draw();
  };

  // 2. Qarışqaları yarat və yolları qursunlar
  const runAnts = () => {
    setStepDescription(`Nəsil ${generation + 1}: ${NUM_ANTS} qarışqa yola çıxır...`);
    
    const newAnts = [];
    const newAntPaths = [];

    for (let k = 0; k < NUM_ANTS; k++) {
      const startCity = k % NUM_CITIES; // Hər şəhərdən başlasın
      const ant = { path: [startCity], distance: 0 };
      
      while (ant.path.length < NUM_CITIES) {
        const nextCity = selectNextCity(ant);
        ant.path.push(nextCity);
      }
      
      ant.distance = calculatePathDistance(ant.path);
      newAnts.push(ant);
      newAntPaths.push(ant.path); // Çəkmək üçün
      
      // Ən yaxşını yoxla
      if (ant.distance < bestDistance) {
        setBestDistance(ant.distance);
        setBestPath(ant.path);
        setStepDescription(`Nəsil ${generation + 1}: Yeni ən yaxşı yol tapıldı! ${Math.round(ant.distance)}`);
      }
    }
    
    antsRef.current = newAnts;
    setAntPaths(newAntPaths); // Çəkmək üçün state-i yenilə
    draw(); // Yolları dərhal çək
  };

  // 3. Feromonları buxarlandır və yenilərini əlavə et
  const updatePheromones = () => {
    setStepDescription(`Nəsil ${generation + 1}: Feromonlar yenilənir...`);
    const pheromones = pheromonesRef.current;
    
    // Buxarlanma
    for (let i = 0; i < NUM_CITIES; i++) {
      for (let j = 0; j < NUM_CITIES; j++) {
        pheromones[i][j] *= (1.0 - EVAPORATION_RATE);
      }
    }

    // Feromon əlavə et
    antsRef.current.forEach(ant => {
      const depositAmount = PHEROMONE_DEPOSIT / ant.distance;
      for (let i = 0; i < ant.path.length - 1; i++) {
        const city1 = ant.path[i];
        const city2 = ant.path[i + 1];
        pheromones[city1][city2] += depositAmount;
        pheromones[city2][city1] += depositAmount; // Simmetrik
      }
      // Başlanğıca qayıdış
      const lastCity = ant.path[ant.path.length - 1];
      const firstCity = ant.path[0];
      pheromones[lastCity][firstCity] += depositAmount;
      pheromones[firstCity][lastCity] += depositAmount;
    });
    
    pheromonesRef.current = pheromones;
    setGeneration(g => g + 1);
    setAntPaths([]); // Köhnə qarışqa yollarını təmizlə
    draw(); // Yenilənmiş feromon və ən yaxşı yolu çək
  };
  
  // 4. Növbəti şəhəri seçmə məntiqi
  const selectNextCity = (ant) => {
    const currentCity = ant.path[ant.path.length - 1];
    const unvisited = [];
    for (let i = 0; i < NUM_CITIES; i++) {
      if (!ant.path.includes(i)) {
        unvisited.push(i);
      }
    }

    let totalProb = 0;
    const probabilities = unvisited.map(cityIndex => {
      const pheromone = Math.pow(pheromonesRef.current[currentCity][cityIndex], ALPHA);
      const heuristic = Math.pow(1 / distance(cities[currentCity], cities[cityIndex]), BETA);
      const prob = pheromone * heuristic;
      totalProb += prob;
      return { city: cityIndex, prob };
    });
    
    const randomChoice = Math.random() * totalProb;
    let cumulativeProb = 0;
    for (const p of probabilities) {
      cumulativeProb += p.prob;
      if (randomChoice <= cumulativeProb) {
        return p.city;
      }
    }
    return unvisited[0]; // Ehtimal uğursuz olarsa
  };

  // 5. Tam bir nəsil (Addım 2 + Addım 3)
  const runOneGeneration = () => {
    runAnts();
    // Qısa bir gecikmə ilə feromonları yeniləyirik ki, qarışqa yolları görünsün
    setTimeout(() => {
      updatePheromones();
    }, 500); // 0.5 saniyə yolları göstər
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">
      {/* Sol: İdarəetmə Paneli */}
      <div className="w-full lg:w-1/3 bg-gray-50 p-4 rounded-lg border">
        <h3 className="text-xl font-bold mb-4 text-gray-800">ACO İdarəetmə Paneli</h3>
        
        {/* Düymələr */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button onClick={runAnts} className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-blue-600">
            <Send size={18} className="mr-2" /> Qarışqa Göndər
          </button>
          <button onClick={updatePheromones} className="flex-1 bg-green-500 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-green-600">
            <FastForward size={18} className="mr-2" /> Feromonları Yenilə
          </button>
        </div>
        <button onClick={runOneGeneration} className="w-full bg-indigo-600 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-indigo-700 mb-4">
          <Play size={18} className="mr-2" /> 1 Nəsil İrəli
        </button>
         <button onClick={initialize} className="w-full bg-red-500 text-white px-3 py-2 rounded-lg flex items-center justify-center hover:bg-red-600">
          <Repeat size={18} className="mr-2" /> Sıfırla
        </button>
        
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
              {bestDistance !== Infinity ? Math.round(bestDistance) : '---'}
            </div>
          </div>
          <div className="bg-gray-200 p-3 rounded-lg text-center">
            <div className="text-sm text-gray-600">Vəziyyət</div>
            <div className="text-md font-semibold text-gray-800 h-10">{stepDescription}</div>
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

export default InteractiveACO;