# Ant Genetic Alqoritmi - Animasiyaların Addım-Addım İzahı

## Ümumi Məlumat

Bu sunumda **Ant Colony Optimization (ACO)** və **Genetik Alqoritm (GA)** alqoritmlərinin iş prinsiplərini göstərən interaktiv animasiyalar var. Hər animasiya real alqoritmin işləmə prosesini addım-addım izah edir.

---

## 1. AnimatedParticles (Parçacıq Animasiyası)

### Məqsəd:
Arxa planda hərəkət edən parçacıqlar yaradır - vizual cəlbedicilik üçün.

### İş Prinsipi:
1. **Parçacıqların yaradılması**: Canvas üzərində təsadüfi mövqelərdə parçacıqlar yaradılır
2. **Hərəkət**: Hər parçacıq öz sürəti ilə hərəkət edir
3. **Sərhəd dönüşü**: Parçacıq ekranın kənarına çatanda istiqamətini dəyişir
4. **Mouse təsiri**: Mouse yaxınlığında parçacıqlar mouse-dan uzaqlaşır
5. **Bağlantı xətləri**: Yaxın parçacıqlar arasında xətlər çəkilir (100px-dən az məsafə)

### Texniki Detallar:
- **Canvas API** istifadə olunur
- **requestAnimationFrame** ilə smooth animasiya
- Hər parçacıq: x, y, sürət, ölçü, şəffaflıq parametrləri var

---

## 2. StepByStepTSP (Addım-Addım TSP Həlli)

### Məqsəd:
Travelling Salesman Problem-in (TSP) Ant Colony Optimization ilə həllini addım-addım göstərir.

### Qraf Strukturu:
- **8 şəhər**: A, B, C, D, E, F, G, H
- **14 yol (edge)**: Hər yolun üzərində ağırlıq (məsafə) göstərilir
- **Almalar**: Hər şəhərdə müxtəlif sayda alma var (məqsəd: ən çox almalı və ən qısa yolu tapmaq)

### Addım-Addım Proses:

#### Addım 1: İlkin Vəziyyət
- **Nə baş verir**: 6 qarışqa başlanğıc nöqtəsində (A şəhəri) toplanır
- **Vizual**: Bütün qarışqalar yaşıl dairədə (A) görünür
- **Məqsəd**: Alqoritmin başlanğıc vəziyyətini göstərmək

#### Addım 2: Qarışqalar Yol Seçir
- **Nə baş verir**: Hər qarışqa növbəti şəhəri seçir
- **Seçim mexanizmi**:
  1. Mümkün qonşu şəhərlər tapılır (daha əvvəl ziyarət edilməyən)
  2. Hər qonşu üçün **ehtimal hesablanır**:
     ```
     Ehtimal = (Feromon^α) × (1/Məsafə^β)
     ```
     - α = 1 (feromon təsiri)
     - β = 2 (məsafə təsiri)
  3. Təsadüfi seçim ehtimallara görə edilir
- **Vizual**: Qarışqalar müxtəlif yollara hərəkət edir
- **Məqsəd**: Feromon və məsafənin təsirini göstərmək

#### Addım 3: Yollar Tamamlanır
- **Nə baş verir**: Qarışqalar bütün şəhərləri ziyarət edir və başlanğıca qayıdır
- **Proses**: 
  - Hər qarışqa 8 şəhəri ziyarət edir
  - Hər şəhərdə almaları toplayır
  - Son şəhərdən başlanğıca (A) qayıdır
- **Vizual**: Qarışqalar tam dövrə çəkir
- **Məqsəd**: Tam yolun yaradılmasını göstərmək

#### Addım 4: Feromon Buraxılır
- **Nə baş verir**: Hər qarışqa keçdiyi yolda feromon buraxır
- **Feromon miqdarı**: 
  ```
  Feromon = 1000 / Yolun_məsafəsi
  ```
  - Qısa yol = daha çox feromon
  - Uzun yol = daha az feromon
- **Vizual**: Sarı xətlər görünür (nə qədər qalın, o qədər güclü feromon)
- **Məqsəd**: Qısa yolların güclənməsini göstərmək

#### Addım 5: Ən Yaxşı Yol Tapılır
- **Nə baş verir**: Bütün yollar müqayisə olunur
- **Qiymətləndirmə**: 
  ```
  Skor = Almalar / Məsafə
  ```
  - Ən yüksək skorlu yol seçilir
- **Vizual**: Ən yaxşı yol yaşıl xəttlə vurğulanır
- **Məqsəd**: Optimal həllin tapılmasını göstərmək

#### Addım 6: Feromon Buxarlanması
- **Nə baş verir**: Köhnə feromon izləri təmizlənir
- **Buxarlanma**: Hər feromon 15% azalır (0.85-ə vurulur)
- **Məqsəd**: Köhnə, zəif izlərin silinməsi
- **Vizual**: Sarı xətlər zəifləşir

### Yeni Nəsil:
Bütün addımlar tamamlandıqdan sonra:
- Yeni nəsil başlayır (generation sayı artır)
- Qarışqalar yenidən başlanğıc nöqtəsində toplanır
- Lakin indi feromon izləri var, ona görə də yaxşı yolları üstün tuturlar
- Proses təkrarlanır, hər nəsildə daha yaxşı həll tapılır

---

## 3. TSPVisualization (Sürətli TSP)

### Məqsəd:
ACO alqoritminin sürətli, davamlı işləməsini göstərir (addım-addım deyil, davamlı).

### Fərqlər:
- **Addım-addım deyil**: Proses davamlı işləyir
- **Daha sürətli**: Hər 500ms-də bir yenilənir
- **Daha çox qarışqa**: 10 qarışqa
- **Məqsəd**: Alqoritmin konvergensiyasını (yaxınlaşmasını) göstərmək

### Proses:
1. Qarışqalar hərəkət edir
2. Hər 3 addımda ACO simulyasiyası işləyir
3. Feromon izləri yaradılır və yenilənir
4. Ən yaxşı yol tədricən tapılır

---

## 4. GeneticAlgorithmVisualization (Genetik Alqoritm)

### Məqsəd:
Genetik Alqoritmin iş prinsiplərini göstərir.

### Proses:

#### 1. İlkin Populyasiya
- **8 fərd** (xromosom) yaradılır
- Hər fərd bir yol təmsil edir (şəhərlərin sırası)
- Təsadüfi yollar

#### 2. Fitness Hesablanması
- Hər fərdin **fitness** dəyəri hesablanır:
  ```
  Fitness = 10000 / Yolun_məsafəsi
  ```
  - Qısa yol = yüksək fitness
  - Uzun yol = aşağı fitness

#### 3. Seçim (Selection)
- Ən yaxşı 2 fərd **elitizm** ilə sağ qalır
- Qalan 6 fərd üçün valideyn seçimi:
  - Fitness-a görə ən yaxşı 4 fərd arasından seçilir
  - Yüksək fitness = daha çox seçilmə şansı

#### 4. Crossover (Çarpazlaşma)
- İki valideynin genləri qarışır
- **Proses**:
  1. Valideyn 1-dən bir hissə götürülür (məs: 2-4 arası şəhərlər)
  2. Valideyn 2-dən qalan şəhərlər sırayla əlavə olunur
  3. Yeni uşaq yaranır
- **Vizual**: Bənövşəyi və çəhrayı xətlər valideynləri göstərir

#### 5. Mutasiya
- 30% ehtimalla təsadüfi dəyişiklik
- İki şəhərin yeri dəyişdirilir
- **Məqsəd**: Müxtəliflik yaratmaq, lokal minimumdan qaçmaq

#### 6. Yeni Nəsil
- 8 yeni fərd yaranır
- Fitness-a görə sıralanır
- Proses təkrarlanır

### Hər Nəsildə:
- Ən yaxşı fərd yaşıl xəttlə göstərilir
- Digər fərdlər boz xətlərlə (zəif)
- Fitness dəyəri artır (daha yaxşı həll)

---

## 5. HybridAlgorithmVisualization (Hibrid Alqoritm)

### Məqsəd:
ACO və GA-nın birlikdə işləməsini göstərir.

### Proses:

#### Faz 1: ACO (Qarışqa Fazı)
- Qarışqalar feromon buraxaraq yollar tapır
- 6 qarışqa hərəkət edir
- Feromon izləri yaradılır
- **Vizual**: Qırmızı qarışqalar, sarı feromon izləri

#### Faz 2: GA (Genetik Fazı)
- ACO-dan alınan yollar populyasiya kimi istifadə olunur
- Crossover və mutasiya tətbiq olunur
- Yeni, yaxşılaşdırılmış yollar yaranır
- **Vizual**: Bənövşəyi qarışqalar (🧬), bənövşəyi optimal yol

#### Təkrar:
- Yeni nəsil yenidən ACO ilə işləyir
- Lakin indi daha yaxşı başlanğıc vəziyyəti var
- Proses təkrarlanır

### Üstünlüklər:
- **ACO**: Lokal axtarış, feromon ilə yaxşı yollar tapır
- **GA**: Qlobal axtarış, crossover ilə yeni kombinasiyalar yaradır
- **Birlikdə**: Daha sürətli və effektiv həll

---

## Vizual Elementlərin İzahı

### Rənglər:
- **Yaşıl dairə**: Başlanğıc nöqtəsi (A)
- **Mavi dairələr**: Digər şəhərlər
- **Sarı xətlər**: Feromon izləri (qalınlıq = güc)
- **Yaşıl xətt**: Ən yaxşı tapılmış yol
- **Bənövşəyi xətt**: GA fazasında optimal yol
- **Qırmızı/Bənövşəyi qarışqalar**: ACO/GA fazası

### Rəqəmlər:
- **Xətlərdəki rəqəmlər**: Yolun ağırlığı (məsafə)
- **🍎 rəqəmi**: Hər şəhərdəki almaların sayı
- **Qarışqa nömrələri**: Qarışqaların identifikasiyası

### Animasiyalar:
- **Qarışqa hərəkəti**: Qarışqalar yollarında hərəkət edir
- **Feromon intensivliyi**: Zamanla artır və ya azalır
- **Yol seçimi**: Qarışqalar feromonlu yolları üstün tutur

---

## Texniki Detallar

### İstifadə olunan Texnologiyalar:
- **React**: Komponent strukturu
- **Canvas API**: Qrafik çəkmə
- **useState/useEffect**: State idarəetməsi və animasiyalar
- **Tailwind CSS**: Stilizasiya

### Performans:
- **requestAnimationFrame**: Smooth animasiyalar
- **Interval-based updates**: Addım-addım proseslər
- **Optimized rendering**: Yalnız dəyişən hissələr yenilənir

---

## Müəllimə Danışarkən Qeyd Ediləcək Nöqtələr

1. **Real alqoritm**: Bu animasiyalar real ACO və GA alqoritmlərinin düzgün tətbiqidir
2. **Təhsil məqsədi**: Hər addım aydın şəkildə göstərilir və izah olunur
3. **İnteraktivlik**: İstifadəçi addımları idarə edə bilir
4. **Vizual anlaşılanlıq**: Rənglər və animasiyalar alqoritmin işini aydınlaşdırır
5. **Praktik tətbiq**: TSP problemi real həyatda logistika, marşrut planlaşdırmada istifadə olunur

---

## Əlavə Məlumat

### Parametrlər:
- **α (alfa)**: Feromon təsiri (1)
- **β (beta)**: Məsafə təsiri (2)
- **ρ (rho)**: Buxarlanma sürəti (0.85-0.9)
- **Q**: Feromon miqdarı (1000)
- **Mutasiya ehtimalı**: 0.3 (30%)

### Optimallaşdırma:
- Alqoritm hər nəsildə daha yaxşı həll tapır
- Konvergensiya: Tədricən optimal həllə yaxınlaşır
- Hibrid yanaşma: İki metodun üstünlüklərini birləşdirir

