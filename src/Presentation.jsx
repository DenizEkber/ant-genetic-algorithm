// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';
// import AnimatedParticles from './components/AnimatedParticles';
// import TSPVisualization from './components/TSPVisualization';
// import GeneticAlgorithmVisualization from './components/GeneticAlgorithmVisualization';
// import HybridAlgorithmVisualization from './components/HybridAlgorithmVisualization';
// import StepByStepTSP from './components/StepByStepTSP';

// const Presentation = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const slides = [
//     // Slide 1: Başlıq
//     {
//       title: "Ant Genetic Alqoritmi",
//       subtitle: "Hibrid Optimallaşdırma Yanaşması: ACO və GA-nın Birləşməsi",
//       content: (
//         <div className="relative flex flex-col items-center justify-center h-full space-y-8">
//           <AnimatedParticles count={60} color="#F59E0B" />
//           <div className="relative z-10 text-6xl animate-bounce">🐜🧬</div>
//           <div className="relative z-10 text-center space-y-4">
//             <p className="text-xl text-gray-600 animate-pulse">Təbiətdən İlham Alan Zəka</p>
//             <p className="text-lg text-gray-500">Qarışqa Koloniyası + Genetik Alqoritm</p>
//           </div>
//         </div>
//       )
//     },
    
//     // Slide 2: Giriş
//     {
//       title: "Giriş: Optimallaşdırma və Təbiət",
//       content: (
//         <div className="space-y-6">
//           <div className="bg-blue-50 p-6 rounded-lg">
//             <h3 className="text-2xl font-bold mb-4 text-blue-900">Optimallaşdırma Nədir?</h3>
//             <p className="text-lg leading-relaxed">
//               Məhdudiyyətlər daxilində <strong>ən yaxşı həlli</strong> tapmaq prosesi. 
//               Məsələn: ən qısa yol, ən az xərc, ən yüksək gəlir.
//             </p>
//           </div>
          
//           <div className="bg-green-50 p-6 rounded-lg">
//             <h3 className="text-2xl font-bold mb-4 text-green-900">Təbiətdən İlham Alan Alqoritmlər</h3>
//             <div className="grid grid-cols-2 gap-4 text-lg">
//               <div className="flex items-center space-x-3">
//                 <span className="text-3xl">🐜</span>
//                 <span><strong>Qarışqa Koloniyası</strong> - yol tapma</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <span className="text-3xl">🧬</span>
//                 <span><strong>Genetik Alqoritm</strong> - evolusiya</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <span className="text-3xl">🐝</span>
//                 <span><strong>Arı Koloniyası</strong> - axtarış</span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <span className="text-3xl">🦅</span>
//                 <span><strong>Quş Sürüsü</strong> - optimallaşdırma</span>
//               </div>
//             </div>
//           </div>
          
//           <p className="text-center text-xl text-gray-700 italic mt-6">
//             Bu alqoritmlər təbiətin milyonlarla il ərzində təkmilləşdirdiyi strategiyaları modelləşdirir.
//           </p>
//         </div>
//       )
//     },
    
//     // Slide 3: ACO
//     {
//       title: "Ant Colony Optimization (ACO)",
//       content: (
//         <div className="space-y-6">
//           <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-200">
//             <h3 className="text-2xl font-bold mb-3 text-amber-900">Əsas İdeya</h3>
//             <p className="text-lg leading-relaxed">
//               Qarışqalar <strong>feromon</strong> adlı kimyəvi maddə buraxaraq yol işarələyirlər. 
//               Qısa yollar daha çox qarışqa cəlb edir və daha çox feromon toplanır.
//             </p>
//           </div>
          
//           <div className="grid grid-cols-2 gap-6">
//             <div className="bg-white p-5 rounded-lg shadow-md">
//               <h4 className="text-xl font-bold mb-3 text-gray-800">İş Prinsipi</h4>
//               <ol className="space-y-2 text-lg list-decimal list-inside">
//                 <li>Qarışqalar təsadüfi yol seçir</li>
//                 <li>Yolda <strong>feromon</strong> buraxır</li>
//                 <li>Digərləri feromonlu yolu üstün tutur</li>
//                 <li>Qısa yollarda feromon cəmləşir</li>
//                 <li>Optimal yol tapılır</li>
//               </ol>
//             </div>
            
//             <div className="bg-white p-5 rounded-lg shadow-md">
//               <h4 className="text-xl font-bold mb-3 text-gray-800">Əsas Parametrlər</h4>
//               <ul className="space-y-2 text-lg">
//                 <li><strong>α (alfa)</strong> - feromon təsiri</li>
//                 <li><strong>β (beta)</strong> - məsafə təsiri</li>
//                 <li><strong>ρ (rho)</strong> - buxarlanma sürəti</li>
//                 <li><strong>Q</strong> - feromon miqdarı</li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="text-center text-5xl mt-4">
//             🏠 ← 🐜🐜🐜 → 🍎
//           </div>
//         </div>
//       )
//     },
    
//     // Slide 4: Genetic Algorithm
//     {
//       title: "Genetic Algorithm (GA)",
//       content: (
//         <div className="space-y-6">
//           <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
//             <h3 className="text-2xl font-bold mb-3 text-purple-900">Təbii Seçilmə Prinsipi</h3>
//             <p className="text-lg leading-relaxed">
//               Darvin nəzəriyyəsindən ilhamlanaraq: <strong>ən güclü həllər sağ qalır</strong>, 
//               zəif olanlar eliminasiya olunur, yeni nəsil daha yaxşı olur.
//             </p>
//           </div>
          
//           <div className="grid grid-cols-2 gap-6">
//             <div className="space-y-4">
//               <div className="bg-white p-5 rounded-lg shadow-md">
//                 <h4 className="text-xl font-bold mb-3 flex items-center">
//                   <span className="text-2xl mr-2">🧬</span> Xromosom
//                 </h4>
//                 <p className="text-lg">Həll variantının kodlaşdırılmış forması</p>
//               </div>
              
//               <div className="bg-white p-5 rounded-lg shadow-md">
//                 <h4 className="text-xl font-bold mb-3 flex items-center">
//                   <span className="text-2xl mr-2">💪</span> Fitness
//                 </h4>
//                 <p className="text-lg">Həllin keyfiyyət göstəricisi</p>
//               </div>
//             </div>
            
//             <div className="space-y-4">
//               <div className="bg-white p-5 rounded-lg shadow-md">
//                 <h4 className="text-xl font-bold mb-3 flex items-center">
//                   <span className="text-2xl mr-2">🔀</span> Crossover
//                 </h4>
//                 <p className="text-lg">İki valideynin genlərinin qarışması</p>
//               </div>
              
//               <div className="bg-white p-5 rounded-lg shadow-md">
//                 <h4 className="text-xl font-bold mb-3 flex items-center">
//                   <span className="text-2xl mr-2">⚡</span> Mutasiya
//                 </h4>
//                 <p className="text-lg">Təsadüfi dəyişiklik və müxtəliflik</p>
//               </div>
//             </div>
//           </div>
          
//           <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-5 rounded-lg text-center">
//             <p className="text-xl font-semibold">
//               Populyasiya → Seçim → Crossover → Mutasiya → Yeni Nəsil → Təkrar
//             </p>
//           </div>
//         </div>
//       )
//     },
    
//     // Slide 5: Ant Genetic Algorithm
//     {
//       title: "Ant Genetic Algorithm (Hibrid)",
//       content: (
//         <div className="space-y-6">
//           <div className="bg-gradient-to-r from-amber-50 to-purple-50 p-6 rounded-lg border-2 border-indigo-300">
//             <h3 className="text-2xl font-bold mb-3 text-indigo-900">ACO + GA = Güclü Hibrid</h3>
//             <p className="text-lg leading-relaxed">
//               <strong>Qarışqa koloniyasının</strong> axtarış qabiliyyəti + <strong>Genetik alqoritmin</strong> 
//               optimizasiya gücü = Daha sürətli və effektiv həll tapma
//             </p>
//           </div>
          
//           <div className="bg-white p-6 rounded-lg shadow-lg">
//             <h4 className="text-2xl font-bold mb-4 text-center text-gray-800">Addım-addım İş Prinsipi</h4>
//             <div className="space-y-3">
//               <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
//                 <span className="text-2xl font-bold text-blue-600 min-w-[40px]">1.</span>
//                 <div>
//                   <p className="font-bold text-lg">İlkin Populyasiya</p>
//                   <p className="text-gray-700">Qarışqalar təsadüfi yollarla başlayır (xromosom kimi)</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
//                 <span className="text-2xl font-bold text-green-600 min-w-[40px]">2.</span>
//                 <div>
//                   <p className="font-bold text-lg">ACO Axtarışı</p>
//                   <p className="text-gray-700">Feromon ilə yollar qiymətləndirilir və yaxşılanır</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
//                 <span className="text-2xl font-bold text-purple-600 min-w-[40px]">3.</span>
//                 <div>
//                   <p className="font-bold text-lg">GA Operatorları</p>
//                   <p className="text-gray-700">Ən yaxşı yollar seçilir, crossover və mutasiya tətbiq olunur</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-lg">
//                 <span className="text-2xl font-bold text-amber-600 min-w-[40px]">4.</span>
//                 <div>
//                   <p className="font-bold text-lg">Feromon Yeniləməsi</p>
//                   <p className="text-gray-700">Yeni nəslin yolları feromon məlumatı ilə zənginləşdirilir</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start space-x-4 p-4 bg-red-50 rounded-lg">
//                 <span className="text-2xl font-bold text-red-600 min-w-[40px]">5.</span>
//                 <div>
//                   <p className="font-bold text-lg">Yenilənmə və Təkrar</p>
//                   <p className="text-gray-700">Optimal həll tapılana qədər proses davam edir</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )
//     },
    
//     // Slide 6: Üstünlük və Çatışmazlıqlar
//     {
//       title: "Hibrid Yanaşmanın Qiymətləndirilməsi",
//       content: (
//         <div className="space-y-6">
//           <div className="grid grid-cols-2 gap-6">
//             <div className="bg-green-50 p-6 rounded-lg border-2 border-green-300">
//               <h3 className="text-2xl font-bold mb-4 text-green-800 flex items-center">
//                 <span className="text-3xl mr-2">✅</span> Üstünlükləri
//               </h3>
//               <ul className="space-y-3 text-lg">
//                 <li className="flex items-start">
//                   <span className="text-green-600 mr-2 font-bold">•</span>
//                   <span><strong>Daha sürətli yığılma</strong> - ACO lokal, GA qlobal axtarış</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-green-600 mr-2 font-bold">•</span>
//                   <span><strong>Lokal minimumdan qaçma</strong> - mutasiya sayəsində</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-green-600 mr-2 font-bold">•</span>
//                   <span><strong>Daha yaxşı həllər</strong> - iki metodun güclü tərəfləri</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-green-600 mr-2 font-bold">•</span>
//                   <span><strong>Çeviklik</strong> - müxtəlif məsələlərə uyğunlaşır</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-green-600 mr-2 font-bold">•</span>
//                   <span><strong>Paralel işləmə</strong> - yüksək hesablama gücü</span>
//                 </li>
//               </ul>
//             </div>
            
//             <div className="bg-red-50 p-6 rounded-lg border-2 border-red-300">
//               <h3 className="text-2xl font-bold mb-4 text-red-800 flex items-center">
//                 <span className="text-3xl mr-2">⚠️</span> Çatışmazlıqları
//               </h3>
//               <ul className="space-y-3 text-lg">
//                 <li className="flex items-start">
//                   <span className="text-red-600 mr-2 font-bold">•</span>
//                   <span><strong>Mürəkkəblik</strong> - daha çox parametr tənzimləməsi</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-red-600 mr-2 font-bold">•</span>
//                   <span><strong>Hesablama xərcləri</strong> - daha çox resurs tələb edir</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-red-600 mr-2 font-bold">•</span>
//                   <span><strong>Tənzimləmə çətinliyi</strong> - α, β, ρ, crossover, mutasiya</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-red-600 mr-2 font-bold">•</span>
//                   <span><strong>İmplementasiya</strong> - kodlaşdırma daha mürəkkəbdir</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-red-600 mr-2 font-bold">•</span>
//                   <span><strong>Konvergensiya riski</strong> - parametrlərdən asılıdır</span>
//                 </li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="bg-blue-50 p-6 rounded-lg text-center">
//             <p className="text-xl font-semibold text-blue-900">
//               <strong>Nəticə:</strong> Mürəkkəb, böyük miqyaslı məsələlər üçün ideal, 
//               sadə məsələlər üçün artıq yüklənmə ola bilər.
//             </p>
//           </div>
//         </div>
//       )
//     },
    
//     // Slide 7: Tətbiq Sahələri
//     {
//       title: "Real Tətbiq Sahələri",
//       content: (
//         <div className="space-y-6">
//           <div className="grid grid-cols-2 gap-5">
//             <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-lg shadow-md">
//               <div className="text-4xl mb-3">🗺️</div>
//               <h4 className="text-xl font-bold mb-2 text-blue-900">Travelling Salesman Problem (TSP)</h4>
//               <p className="text-lg text-gray-700">
//                 Şəhərlər arası <strong>ən qısa marşrut</strong> tapma - logistika, çatdırılma xidmətləri
//               </p>
//             </div>
            
//             <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg shadow-md">
//               <div className="text-4xl mb-3">🌐</div>
//               <h4 className="text-xl font-bold mb-2 text-green-900">Şəbəkə Marşrutlaşdırması</h4>
//               <p className="text-lg text-gray-700">
//                 İnternet və telekom şəbəkələrində <strong>optimal data yolu</strong> tapma
//               </p>
//             </div>
            
//             <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-lg shadow-md">
//               <div className="text-4xl mb-3">📅</div>
//               <h4 className="text-xl font-bold mb-2 text-purple-900">Cədvəl Planlaşdırması</h4>
//               <p className="text-lg text-gray-700">
//                 Dərs cədvəli, iş qrafiki, <strong>resurs bölgüsü</strong> optimizasiyası
//               </p>
//             </div>
            
//             <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-5 rounded-lg shadow-md">
//               <div className="text-4xl mb-3">🏭</div>
//               <h4 className="text-xl font-bold mb-2 text-amber-900">İstehsal Optimallaşdırması</h4>
//               <p className="text-lg text-gray-700">
//                 İstehsal xəttinin təşkili, <strong>resurs idarəetməsi</strong>, anbarlama
//               </p>
//             </div>
            
//             <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-lg shadow-md">
//               <div className="text-4xl mb-3">🤖</div>
//               <h4 className="text-xl font-bold mb-2 text-red-900">Robot Yol Planlaması</h4>
//               <p className="text-lg text-gray-700">
//                 Avtonom robotlar, dronlar üçün <strong>maneə keçmə</strong> və naviqasiya
//               </p>
//             </div>
            
//             <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-5 rounded-lg shadow-md">
//               <div className="text-4xl mb-3">⚡</div>
//               <h4 className="text-xl font-bold mb-2 text-pink-900">Enerji Şəbəkələri</h4>
//               <p className="text-lg text-gray-700">
//                 Elektrik şəbəkəsində <strong>enerji paylanması</strong>, smart grid idarəetməsi
//               </p>
//             </div>
//           </div>
          
//           <div className="bg-indigo-50 p-5 rounded-lg border-2 border-indigo-200 text-center">
//             <p className="text-xl font-semibold text-indigo-900">
//               Kombinatorial optimallaşdırma məsələlərində <strong>yüksək effektivlik</strong> göstərir
//             </p>
//           </div>
//         </div>
//       )
//     },
    
//     // Slide 8: Addım-Addım TSP
//     {
//       title: "Addım-Addım: Ant Colony Optimization",
//       content: (
//         <div className="space-y-4">
//           <StepByStepTSP />
//         </div>
//       )
//     },
    
//     // Slide 8.1: Sürətli TSP Vizualizasiyası
//     {
//       title: "Canlı Nümunə: Ant Colony Optimization (Sürətli)",
//       content: (
//         <div className="space-y-4">
//           <TSPVisualization />
//         </div>
//       )
//     },
    
//     // Slide 8.5: Genetik Alqoritm Vizualizasiyası
//     {
//       title: "Canlı Nümunə: Genetik Alqoritm",
//       content: (
//         <div className="space-y-4">
//           <GeneticAlgorithmVisualization />
//         </div>
//       )
//     },
    
//     // Slide 8.6: Hibrid Alqoritm
//     {
//       title: "Canlı Nümunə: Hibrid Alqoritm (ACO + GA)",
//       content: (
//         <div className="space-y-4">
//           <HybridAlgorithmVisualization />
//         </div>
//       )
//     },
    
//     // Slide 9: Nəticə
//     {
//       title: "Nəticə və Gələcək İstiqamətlər",
//       content: (
//         <div className="space-y-6">
//           <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border-2 border-indigo-300">
//             <h3 className="text-2xl font-bold mb-4 text-indigo-900">Əsas Nəticələr</h3>
//             <div className="space-y-3 text-lg">
//               <p className="flex items-start">
//                 <span className="text-2xl mr-3">✓</span>
//                 <span>Ant Genetic Algorithm <strong>hibrid yanaşma</strong>dır - ACO və GA-nın üstünlüklərini birləşdirir</span>
//               </p>
//               <p className="flex items-start">
//                 <span className="text-2xl mr-3">✓</span>
//                 <span><strong>Mürəkkəb optimallaşdırma məsələlərində</strong> ənənəvi metodlardan üstündür</span>
//               </p>
//               <p className="flex items-start">
//                 <span className="text-2xl mr-3">✓</span>
//                 <span>Real həyatda <strong>geniş tətbiq sahəsi</strong> var - logistikadan robototexnikaya</span>
//               </p>
//               <p className="flex items-start">
//                 <span className="text-2xl mr-3">✓</span>
//                 <span>Parametr tənzimləməsi vacibdir, lakin <strong>çevik və güclüdür</strong></span>
//               </p>
//             </div>
//           </div>
          
//           <div className="bg-green-50 p-6 rounded-lg">
//             <h3 className="text-2xl font-bold mb-4 text-green-900">🔬 Gələcək Tədqiqat İstiqamətləri</h3>
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <p className="text-lg"><strong>• Avtomatik parametr tənzimləməsi</strong></p>
//                 <p className="text-gray-700 ml-4">Maşın öyrənməsi ilə optimal parametrlərin seçilməsi</p>
                
//                 <p className="text-lg mt-3"><strong>• Paralel hesablama</strong></p>
//                 <p className="text-gray-700 ml-4">GPU və klaster sistemlər üzərində sürətləndirmə</p>
                
//                 <p className="text-lg mt-3"><strong>• Kvant hesablamaları ilə inteqrasiya</strong></p>
//                 <p className="text-gray-700 ml-4">Kvant alqoritmlərinin potensialı</p>
//               </div>
              
//               <div className="space-y-2">
//                 <p className="text-lg"><strong>• Digər metahevristiklərlə hibridləşmə</strong></p>
//                 <p className="text-gray-700 ml-4">PSO, Simulated Annealing ilə birləşmə</p>
                
//                 <p className="text-lg mt-3"><strong>• Dinamik və real-vaxt məsələlər</strong></p>
//                 <p className="text-gray-700 ml-4">Dəyişən şəraitlərə adaptiv cavab</p>
                
//                 <p className="text-lg mt-3"><strong>• Çoxmeyarlı optimallaşdırma</strong></p>
//                 <p className="text-gray-700 ml-4">Eyni anda bir neçə məqsədin optimizasiyası</p>
//               </div>
//             </div>
//           </div>
          
//           <div className="bg-amber-50 p-6 rounded-lg text-center border-2 border-amber-300">
//             <p className="text-2xl font-bold text-amber-900 mb-2">
//               🚀 Təbiətdən ilham alan alqoritmlər gələcəyin texnologiyalarını formalaşdırır
//             </p>
//             <p className="text-lg text-gray-700 italic">
//               "Ən yaxşı həllər təbiətdə artıq mövcuddur, biz sadəcə onları başa düşməli və tətbiq etməliyik"
//             </p>
//           </div>
//         </div>
//       )
//     },
    
//     // Slide 10: İstinadlar
//     {
//       title: "İstinadlar və Mənbələr",
//       content: (
//         <div className="space-y-6">
//           <div className="bg-gray-50 p-6 rounded-lg">
//             <h3 className="text-2xl font-bold mb-4 text-gray-800">📚 Əsas Mənbələr</h3>
//             <div className="space-y-4 text-lg">
//               <div className="bg-white p-4 rounded shadow-sm">
//                 <p className="font-bold text-blue-900">1. Dorigo, M., & Stützle, T. (2004)</p>
//                 <p className="text-gray-700 ml-4">
//                   "Ant Colony Optimization" - MIT Press. Qarışqa koloniyası optimizasiyasının əsas əsəri.
//                 </p>
//               </div>
              
//               <div className="bg-white p-4 rounded shadow-sm">
//                 <p className="font-bold text-blue-900">2. Holland, J. H. (1992)</p>
//                 <p className="text-gray-700 ml-4">
//                   "Adaptation in Natural and Artificial Systems" - Genetik alqoritmlərin bünövrəsi.
//                 </p>
//               </div>
              
//               <div className="bg-white p-4 rounded shadow-sm">
//                 <p className="font-bold text-blue-900">3. Deng, W., Chen, R., He, B., et al. (2012)</p>
//                 <p className="text-gray-700 ml-4">
//                   "A novel two-stage hybrid swarm intelligence optimization algorithm" - Hibrid yanaşmaların təhlili.
//                 </p>
//               </div>
              
//               <div className="bg-white p-4 rounded shadow-sm">
//                 <p className="font-bold text-blue-900">4. Blum, C., & Roli, A. (2003)</p>
//                 <p className="text-gray-700 ml-4">
//                   "Metaheuristics in combinatorial optimization" - Metahevristik metodların icmalı.
//                 </p>
//               </div>
              
//               <div className="bg-white p-4 rounded shadow-sm">
//                 <p className="font-bold text-blue-900">5. Talbi, E. G. (2009)</p>
//                 <p className="text-gray-700 ml-4">
//                   "Metaheuristics: From Design to Implementation" - Praktik tətbiq üçün bələdçi.
//                 </p>
//               </div>
//             </div>
//           </div>
          
//           <div className="bg-blue-50 p-6 rounded-lg">
//             <h3 className="text-2xl font-bold mb-3 text-blue-900">🌐 Əlavə Resurslar</h3>
//             <ul className="space-y-2 text-lg text-gray-700">
//               <li>• IEEE Xplore Digital Library - son tədqiqat məqalələri</li>
//               <li>• ScienceDirect - optimallaşdırma alqoritmləri üzrə jurnallar</li>
//               <li>• GitHub - açıq kodlu implementasiyalar</li>
//               <li>• Coursera, edX - onlayn kurslar</li>
//             </ul>
//           </div>
          
//           <div className="text-center bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg">
//             <p className="text-3xl font-bold text-gray-800 mb-2">Təşəkkürlər!</p>
//             <p className="text-xl text-gray-700">Suallarınız üçün hazıram 🙋</p>
//           </div>
//         </div>
//       )
//     }
//   ];

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
//   };

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };

//   return (
//     <div className="w-full min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col relative custom-scrollbar">
//       {/* Arxa plan animasiyası */}
//       <AnimatedParticles count={30} color="#93C5FD" />
      
//       {/* Əsas slayd sahəsi */}
//       <div className="flex-1 flex items-start justify-center p-8 relative z-10 min-h-screen">
//         <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl p-12 flex flex-col my-8">
//           {/* Başlıq */}
//           <div className="mb-6 flex-shrink-0">
//             <h1 className="text-4xl font-bold text-gray-800 mb-2">
//               {slides[currentSlide].title}
//             </h1>
//             {slides[currentSlide].subtitle && (
//               <p className="text-2xl text-gray-600">{slides[currentSlide].subtitle}</p>
//             )}
//             <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mt-4"></div>
//           </div>
          
//           {/* Məzmun */}
//           <div className="flex-1 slide-content">
//             {slides[currentSlide].content}
//           </div>
//         </div>
//       </div>
      
//       {/* Naviqasiya paneli */}
//       <div className="bg-gray-800 text-white p-4">
//         <div className="max-w-6xl mx-auto flex items-center justify-between">
//           {/* Sol - Əvvəlki düyməsi */}
//           <button
//             onClick={prevSlide}
//             className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
//             disabled={currentSlide === 0}
//           >
//             <ChevronLeft size={24} />
//             <span>Əvvəlki</span>
//           </button>
          
//           {/* Orta - Slayd göstəriciləri */}
//           <div className="flex items-center space-x-2">
//             {slides.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => goToSlide(index)}
//                 className={`w-3 h-3 rounded-full transition-all ${
//                   index === currentSlide
//                     ? 'bg-blue-500 w-8'
//                     : 'bg-gray-600 hover:bg-gray-500'
//                 }`}
//               />
//             ))}
//           </div>
          
//           {/* Sağ - Növbəti düyməsi */}
//           <button
//             onClick={nextSlide}
//             className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
//             disabled={currentSlide === slides.length - 1}
//           >
//             <span>Növbəti</span>
//             <ChevronRight size={24} />
//           </button>
//         </div>
        
//         {/* Slayd sayğacı */}
//         <div className="text-center mt-2 text-gray-400 text-sm">
//           Slayd {currentSlide + 1} / {slides.length}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Presentation;

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Brain, Bug, Dna, Merge, Target } from 'lucide-react';

// Yeni komponentləri import edirik
import AnimatedParticles from './components/AnimatedParticles';
import WhatIsTSP from './components/WhatIsTSP';
import ACOExplanation from './components/ACOExplanation';
import GAExplanation from './components/GAExplanation';
import InteractiveACO from './components/InteractiveACO';
import InteractiveGA from './components/InteractiveGA';
import InteractiveHybrid from './components/InteractiveHybrid';


const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // === Slayd 1: Başlıq ===
    {
      title: "Hibrid Ağıl: Qarışqa və Genetik Alqoritmlər",
      subtitle: "TSP-nin Həlli üçün Təbiətdən İlhamlanan Hibrid Yanaşma",
      icon: Brain,
      content: (
        <div className="relative flex flex-col items-center justify-center h-full space-y-8">
          <AnimatedParticles count={60} color="#3B82F6" />
          <div className="relative z-10 text-6xl animate-bounce">🐜 + 🧬</div>
          <div className="relative z-10 text-center space-y-4">
            <p className="text-xl text-gray-600">Təbiətdən İlham Alan Optimallaşdırma</p>
          </div>
        </div>
      )
    },
    
    // === Slayd 2: Problem ===
    {
      title: "Problem: Səyyar Satıcı (TSP)",
      subtitle: "Bütün şəhərləri gəzib başlanğıca qayıtmağın ən qısa yolu necə tapılır?",
      icon: Target,
      content: <WhatIsTSP />
    },
    
    // === Slayd 3: Həll 1 (İzah) ===
    {
      title: "Həll 1: Qarışqa Koloniyası (ACO)",
      subtitle: "Fiziki izah: Qarışqalar yolu necə tapır?",
      icon: Bug,
      content: <ACOExplanation />
    },
    
    // === Slayd 4: Həll 1 (Demo) ===
    {
      title: "İnteraktiv ACO Demosu",
      subtitle: "Addım-addım idarəetmə: Qarışqaları göndərin və feromonları yeniləyin.",
      icon: Bug,
      content: <InteractiveACO />
    },

    // === Slayd 5: Həll 2 (İzah) ===
    {
      title: "Həll 2: Genetik Alqoritm (GA)",
      subtitle: "Fiziki izah: Təkamül ən yaxşını necə seçir?",
      icon: Dna,
      content: <GAExplanation />
    },

    // === Slayd 6: Həll 2 (Demo) ===
    {
      title: "İnteraktiv GA Demosu",
      subtitle: "Addım-addım idarəetmə: Nəsilləri bir-bir təkamül etdirin.",
      icon: Dna,
      content: <InteractiveGA />
    },

    // === Slayd 7: Hibrid (İzah) ===
    {
      title: "Hibrid Güc: ACO + GA",
      subtitle: "Niyə ikisini birləşdiririk?",
      icon: Merge,
      content: (
        <div className="text-center p-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-6">🐜 🤝 🧬</div>
          <h3 className="text-3xl font-bold text-indigo-700 mb-4">"Ən Yaxşıların Birləşməsi"</h3>
          <p className="text-xl text-gray-700 mb-6">
            Bu yanaşma hər iki alqoritmin güclü tərəflərini birləşdirir.
          </p>
          <div className="flex flex-col md:flex-row gap-4 text-left">
            <div className="flex-1 p-6 bg-amber-50 rounded-lg border border-amber-200">
              <h4 className="text-xl font-semibold text-amber-800 mb-2">1. ACO Başlayır (Kəşfiyyat)</h4>
              <p className="text-gray-600">Qarışqalar əvvəlcə qlobal axtarış edir, feromonlar vasitəsilə "yaxşı" bölgələri (yol hissələrini) tapır və GA üçün **yüksək keyfiyyətli ilkin populyasiya** yaradır.</p>
            </div>
            <div className="flex-1 p-6 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="text-xl font-semibold text-purple-800 mb-2">2. GA Təkmilləşdirir (İstismar)</h4>
              <p className="text-gray-600">GA, ACO-nun tapdığı bu "yaxşı" yolları götürür və Crossover/Mutasiya vasitəsilə onları **daha da təkmilləşdirir**, ən optimal həllə daha tez çatır.</p>
            </div>
          </div>
        </div>
      )
    },
    
    // === Slayd 8: Hibrid (Demo) ===
    {
      title: "İnteraktiv Hibrid Demo",
      subtitle: "Əvvəlcə ACO fazını, sonra GA fazını başladın.",
      icon: Merge,
      content: <InteractiveHybrid />
    },

    // === Slayd 9: Nəticə ===
    {
      title: "Yekun",
      subtitle: "Təbiətdən ilham alaraq mürəkkəb problemləri həll etmək.",
      icon: Brain,
      content: (
         <div className="text-center p-10 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Hibrid yanaşma, tək yanaşmalardan daha sürətli və daha dəqiq nəticə verir.</h3>
            <p className="text-xl text-gray-600">
              Suallar?
            </p>
         </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? 0 : prev - 1));
  };
  
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const ActiveSlideIcon = slides[currentSlide].icon || Brain;

  return (
    <div className="flex flex-col h-screen bg-gray-100 text-gray-900">
      
      {/* Üst Başlıq */}
      <header className="bg-white shadow-md p-4 z-20">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <ActiveSlideIcon className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {slides[currentSlide].title}
              </h1>
              <p className="text-sm text-gray-500">
                {slides[currentSlide].subtitle}
              </p>
            </div>
          </div>
          <div className="text-gray-400 text-sm">
            Slayd {currentSlide + 1} / {slides.length}
          </div>
        </div>
      </header>

      {/* Əsas Slayd Məzmunu */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-12">
        <div className="container mx-auto bg-white rounded-lg shadow-xl min-h-[60vh] p-6">
          {slides[currentSlide].content}
        </div>
      </main>

      {/* Alt Naviqasiya */}
      <footer className="bg-gray-800 text-white p-4 z-20 shadow-inner">
        <div className="container mx-auto flex items-center justify-between">
          {/* Sol - Əvvəlki düyməsi */}
          <button
            onClick={prevSlide}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentSlide === 0}
          >
            <ChevronLeft size={24} />
            <span>Əvvəlki</span>
          </button>
          
          {/* Orta - Slayd göstəriciləri */}
          <div className="flex items-center space-x-2">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-blue-500 w-8'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Slayd ${index + 1}: ${slide.title}`}
              />
            ))}
          </div>
          
          {/* Sağ - Növbəti düyməsi */}
          <button
            onClick={nextSlide}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentSlide === slides.length - 1}
          >
            <span>Növbəti</span>
            <ChevronRight size={24} />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Presentation;