-- Quizei seed: 5 categories, 50 questions, 200 options
-- Idempotent: INSERT OR IGNORE

-- ─── Categories ───────────────────────────────────────────────────────────────

INSERT OR IGNORE INTO category (id, name, slug, description, createdAt) VALUES
  ('cat_ml',    'ML Temelleri',    'ml-temelleri',    'Makine öğrenmesinin temel kavramları',         1748044800),
  ('cat_nlp',   'NLP',             'nlp',             'Doğal dil işleme algoritmaları ve modelleri',  1748044800),
  ('cat_cv',    'Computer Vision', 'computer-vision', 'Görüntü işleme ve bilgisayarlı görü',          1748044800),
  ('cat_dl',    'Derin Öğrenme',   'derin-ogrenme',   'Derin sinir ağları ve mimarileri',             1748044800),
  ('cat_mlops', 'MLOps',           'mlops',           'ML sistemlerinin prodüksiyona alınması',       1748044800);

-- ─── ML Temelleri — 10 soru ───────────────────────────────────────────────────

INSERT OR IGNORE INTO question (id, categoryId, difficulty, text, explanation, createdAt) VALUES
  ('q_ml_01','cat_ml','beginner',     'Supervised learning''de eğitim verisi nasıl olmalıdır?',                        'Supervised learning''de her örnek bir girdi-çıktı çifti içerir; model bu etiketli veriden öğrenir.',            1748044800),
  ('q_ml_02','cat_ml','beginner',     'Overfitting''i önlemek için hangi yöntem kullanılır?',                          'Regularization (L1/L2), dropout veya daha fazla veri kullanmak overfitting''i azaltır.',                     1748044800),
  ('q_ml_03','cat_ml','intermediate', 'K-Fold cross-validation''ın amacı nedir?',                                      'Modelin genelleme performansını ölçmek için veriyi k parçaya böler, her seferinde farklı bir parçayı test seti olarak kullanır.', 1748044800),
  ('q_ml_04','cat_ml','intermediate', 'Bias-variance tradeoff''da yüksek variance ne anlama gelir?',                   'Yüksek variance modelin eğitim verisine çok uyduğunu (overfitting) gösterir; test performansı düşer.',         1748044800),
  ('q_ml_05','cat_ml','beginner',     'Gradient descent''te learning rate çok büyük olursa ne olur?',                  'Çok büyük learning rate ile model optimum değerden sapabilir veya kayıp fonksiyonu ıraksayabilir.',           1748044800),
  ('q_ml_06','cat_ml','intermediate', 'L2 regularization''ın ağırlıklara etkisi nedir?',                               'L2, ağırlıkların karelerini cezalandırarak büyük ağırlıkları sıfıra yaklaştırır (weight decay).',            1748044800),
  ('q_ml_07','cat_ml','beginner',     'Feature scaling neden gereklidir?',                                             'Farklı ölçeklerdeki özellikler gradient descent''i yavaşlatır; normalizing/standardizing eğitimi hızlandırır.',  1748044800),
  ('q_ml_08','cat_ml','intermediate', 'Confusion matrix''te Precision nasıl hesaplanır?',                              'Precision = TP / (TP + FP). Modelin pozitif dediği örneklerin ne kadarının gerçekten pozitif olduğunu gösterir.', 1748044800),
  ('q_ml_09','cat_ml','intermediate', 'ROC eğrisinin altındaki alan (AUC) neyi ifade eder?',                           'AUC = 1 mükemmel sınıflandırıcıyı, AUC = 0.5 rastgele sınıflandırıcıyı ifade eder; sınıf dengesizliğinde faydalıdır.', 1748044800),
  ('q_ml_10','cat_ml','expert',       'Bagging yöntemi nasıl çalışır?',                                                'Bagging, bootstrap örnekleri üzerinde bağımsız modeller eğitip tahminleri ortalayarak varyansı azaltır (örn. Random Forest).', 1748044800);

INSERT OR IGNORE INTO option (id, questionId, text, isCorrect) VALUES
  ('o_ml_01_a','q_ml_01','Etiketli girdi-çıktı çiftleri içerir',1),
  ('o_ml_01_b','q_ml_01','Yalnızca girdilerden oluşur',0),
  ('o_ml_01_c','q_ml_01','Ödül sinyali içerir',0),
  ('o_ml_01_d','q_ml_01','Kümeleme için kullanılır',0),

  ('o_ml_02_a','q_ml_02','Regularization uygulamak',1),
  ('o_ml_02_b','q_ml_02','Model kapasitesini artırmak',0),
  ('o_ml_02_c','q_ml_02','Eğitim adımını artırmak',0),
  ('o_ml_02_d','q_ml_02','Özellik sayısını artırmak',0),

  ('o_ml_03_a','q_ml_03','Modelin genelleme performansını güvenilir biçimde tahmin etmek',1),
  ('o_ml_03_b','q_ml_03','Eğitim hızını artırmak',0),
  ('o_ml_03_c','q_ml_03','Veri setini büyütmek',0),
  ('o_ml_03_d','q_ml_03','Hiperparametre sayısını azaltmak',0),

  ('o_ml_04_a','q_ml_04','Model eğitim verisine aşırı uymuştur',1),
  ('o_ml_04_b','q_ml_04','Model yeterince karmaşık değildir',0),
  ('o_ml_04_c','q_ml_04','Eğitim ve test hatası birbirine yakındır',0),
  ('o_ml_04_d','q_ml_04','Veri setinde gürültü yoktur',0),

  ('o_ml_05_a','q_ml_05','Kayıp fonksiyonu ıraksayabilir',1),
  ('o_ml_05_b','q_ml_05','Model daha hızlı yakınsar',0),
  ('o_ml_05_c','q_ml_05','Gradient sıfıra yaklaşır',0),
  ('o_ml_05_d','q_ml_05','Regularization etkisi artar',0),

  ('o_ml_06_a','q_ml_06','Büyük ağırlıkları sıfıra yaklaştırır',1),
  ('o_ml_06_b','q_ml_06','Küçük ağırlıkları sıfıra eşitler (sparsity)',0),
  ('o_ml_06_c','q_ml_06','Öğrenme hızını düşürür',0),
  ('o_ml_06_d','q_ml_06','Aktivasyon fonksiyonunu değiştirir',0),

  ('o_ml_07_a','q_ml_07','Farklı ölçekler gradient descent''i yavaşlatır',1),
  ('o_ml_07_b','q_ml_07','Veri setini küçültmek için kullanılır',0),
  ('o_ml_07_c','q_ml_07','Aşırı uyumu engellemek için zorunludur',0),
  ('o_ml_07_d','q_ml_07','Yalnızca görüntü verilerinde gereklidir',0),

  ('o_ml_08_a','q_ml_08','TP / (TP + FP)',1),
  ('o_ml_08_b','q_ml_08','TP / (TP + FN)',0),
  ('o_ml_08_c','q_ml_08','TN / (TN + FP)',0),
  ('o_ml_08_d','q_ml_08','(TP + TN) / (TP + TN + FP + FN)',0),

  ('o_ml_09_a','q_ml_09','1''e yakın mükemmel sınıflandırıcıyı ifade eder',1),
  ('o_ml_09_b','q_ml_09','Kayıp fonksiyonunun minimum değerini gösterir',0),
  ('o_ml_09_c','q_ml_09','Eğitim süresini ölçer',0),
  ('o_ml_09_d','q_ml_09','Modelin parametr sayısını gösterir',0),

  ('o_ml_10_a','q_ml_10','Bootstrap örnekler üzerinde bağımsız modeller eğitip ortalama alır',1),
  ('o_ml_10_b','q_ml_10','Modelleri sırayla eğiterek hatayı düzeltir',0),
  ('o_ml_10_c','q_ml_10','Tek bir derin modeli parçalara böler',0),
  ('o_ml_10_d','q_ml_10','Eğitim verisini yalnızca bir kez kullanır',0);

-- ─── NLP — 10 soru ────────────────────────────────────────────────────────────

INSERT OR IGNORE INTO question (id, categoryId, difficulty, text, explanation, createdAt) VALUES
  ('q_nlp_01','cat_nlp','beginner',     'TF-IDF''te IDF bileşeni ne anlama gelir?',                                     'IDF (Inverse Document Frequency) bir kelimenin corpus genelinde ne kadar nadir olduğunu ölçer; nadir kelimeler daha yüksek skor alır.', 1748044800),
  ('q_nlp_02','cat_nlp','intermediate', 'Word2Vec hangi problemi çözer?',                                               'Kelimeleri anlamsal ilişkileri koruyan yoğun vektörlere (embedding) dönüştürür; benzer kelimeler uzayda birbirine yakın olur.', 1748044800),
  ('q_nlp_03','cat_nlp','expert',       'Transformer''daki self-attention mekanizması ne yapar?',                        'Her token''ın diğer tüm token''larla ilişkisini ağırlıklı olarak hesaplar; uzun mesafeli bağımlılıkları yakalar.', 1748044800),
  ('q_nlp_04','cat_nlp','beginner',     'Tokenization nedir?',                                                          'Metni kelime, alt-kelime veya karakter gibi temel birimlere (token) bölme işlemidir.',                          1748044800),
  ('q_nlp_05','cat_nlp','intermediate', 'Named Entity Recognition (NER) ne yapar?',                                     'Metin içindeki kişi, yer, kurum gibi adlandırılmış varlıkları tanımlar ve sınıflandırır.',                      1748044800),
  ('q_nlp_06','cat_nlp','intermediate', 'BERT''in diğer dil modellerinden temel farkı nedir?',                          'BERT çift yönlü (bidirectional) Transformer kullanır; bir token''ı hem sol hem sağ bağlamla kodlar.',              1748044800),
  ('q_nlp_07','cat_nlp','beginner',     'Lemmatization ile stemming arasındaki fark nedir?',                             'Lemmatization dilbilgisel analiz yaparak kök sözcüğü döndürür; stemming kural tabanlı olup hatalı kökler üretebilir.', 1748044800),
  ('q_nlp_08','cat_nlp','beginner',     'Bag of Words modelinin temel eksikliği nedir?',                                 'Kelime sırasını ve bağlamı göz ardı eder; "iyi değil" ile "iyi" aynı anlama geliyormuş gibi işlenir.',           1748044800),
  ('q_nlp_09','cat_nlp','intermediate', 'Byte-Pair Encoding (BPE) tokenizer''ın avantajı nedir?',                       'Bilinmeyen kelimeleri alt-kelime parçalarına bölerek OOV (out-of-vocabulary) sorununu azaltır.',                  1748044800),
  ('q_nlp_10','cat_nlp','expert',       'RLHF (Reinforcement Learning from Human Feedback) ne amaçla kullanılır?',      'Dil modellerini insan tercihlerine göre hizalamak için kullanılır; ChatGPT gibi modellerin eğitiminde kritik rol oynar.', 1748044800);

INSERT OR IGNORE INTO option (id, questionId, text, isCorrect) VALUES
  ('o_nlp_01_a','q_nlp_01','Kelimenin corpus genelinde nadirliliğini ölçer',1),
  ('o_nlp_01_b','q_nlp_01','Kelimenin belgede kaç kez geçtiğini sayar',0),
  ('o_nlp_01_c','q_nlp_01','Kelimenin uzunluğunu normalizer',0),
  ('o_nlp_01_d','q_nlp_01','Kelimenin duygusal yükünü ölçer',0),

  ('o_nlp_02_a','q_nlp_02','Kelimeleri anlamsal ilişkileri koruyan vektörlere dönüştürür',1),
  ('o_nlp_02_b','q_nlp_02','Cümleleri özetler',0),
  ('o_nlp_02_c','q_nlp_02','Dil çevirisi yapar',0),
  ('o_nlp_02_d','q_nlp_02','Metin sınıflandırma yapar',0),

  ('o_nlp_03_a','q_nlp_03','Her token''ın diğer token''larla ağırlıklı ilişkisini hesaplar',1),
  ('o_nlp_03_b','q_nlp_03','Yalnızca önceki token''lara bakar',0),
  ('o_nlp_03_c','q_nlp_03','CNN''deki evrişim işlemini uygular',0),
  ('o_nlp_03_d','q_nlp_03','Token''ları rastgele karıştırır',0),

  ('o_nlp_04_a','q_nlp_04','Metni temel birimlere (token) bölme işlemi',1),
  ('o_nlp_04_b','q_nlp_04','Metni özetleme işlemi',0),
  ('o_nlp_04_c','q_nlp_04','Duygu analizi yapma işlemi',0),
  ('o_nlp_04_d','q_nlp_04','Metin oluşturma işlemi',0),

  ('o_nlp_05_a','q_nlp_05','Metin içindeki adlandırılmış varlıkları tanır',1),
  ('o_nlp_05_b','q_nlp_05','Cümle kökleri bulur',0),
  ('o_nlp_05_c','q_nlp_05','Kelimeler arası benzerlik hesaplar',0),
  ('o_nlp_05_d','q_nlp_05','Metin çevirisi yapar',0),

  ('o_nlp_06_a','q_nlp_06','Çift yönlü bağlamı aynı anda işler',1),
  ('o_nlp_06_b','q_nlp_06','Yalnızca soldan sağa okur',0),
  ('o_nlp_06_c','q_nlp_06','Recurrent katmanlar kullanır',0),
  ('o_nlp_06_d','q_nlp_06','Yalnızca sınıflandırma görevleri için tasarlanmıştır',0),

  ('o_nlp_07_a','q_nlp_07','Lemmatization dilbilgisel kök, stemming kural tabanlı kök döndürür',1),
  ('o_nlp_07_b','q_nlp_07','İkisi tamamen aynı sonucu üretir',0),
  ('o_nlp_07_c','q_nlp_07','Stemming daha yavaş ama daha doğrudur',0),
  ('o_nlp_07_d','q_nlp_07','Lemmatization yalnızca İngilizce için çalışır',0),

  ('o_nlp_08_a','q_nlp_08','Kelime sırasını ve bağlamı göz ardı eder',1),
  ('o_nlp_08_b','q_nlp_08','Çok yüksek bellek kullanımı',0),
  ('o_nlp_08_c','q_nlp_08','Yalnızca kısa metinlerde çalışır',0),
  ('o_nlp_08_d','q_nlp_08','Nadir kelimelere ağırlık veremez',0),

  ('o_nlp_09_a','q_nlp_09','OOV sorununu alt-kelime bölümlemesiyle azaltır',1),
  ('o_nlp_09_b','q_nlp_09','Sözlük boyutunu sabit tutar',0),
  ('o_nlp_09_c','q_nlp_09','Yalnızca karakter düzeyinde tokenize eder',0),
  ('o_nlp_09_d','q_nlp_09','Büyük-küçük harf ayrımını ortadan kaldırır',0),

  ('o_nlp_10_a','q_nlp_10','Modeli insan tercihlerine göre hizalar',1),
  ('o_nlp_10_b','q_nlp_10','Modeli daha büyük veri setiyle ön-eğitir',0),
  ('o_nlp_10_c','q_nlp_10','Modelin çıkarım hızını artırır',0),
  ('o_nlp_10_d','q_nlp_10','Modeli küçük bir göreve fine-tune eder',0);

-- ─── Computer Vision — 10 soru ───────────────────────────────────────────────

INSERT OR IGNORE INTO question (id, categoryId, difficulty, text, explanation, createdAt) VALUES
  ('q_cv_01','cat_cv','beginner',     'Convolutional katmanın görüntü işlemedeki temel rolü nedir?',                    'Konvolüsyon filtresi, görüntüden kenar ve doku gibi yerel özellikleri öğrenir; ağırlıklar tüm konumda paylaşılır.', 1748044800),
  ('q_cv_02','cat_cv','beginner',     'Max pooling katmanının amacı nedir?',                                            'Uzamsal boyutu küçülterek öteleme değişmezliği sağlar ve hesaplama maliyetini düşürür.',                          1748044800),
  ('q_cv_03','cat_cv','intermediate', 'Transfer learning CV''de nasıl uygulanır?',                                      'ImageNet gibi büyük veride önceden eğitilmiş model ağırlıkları alınır; son katmanlar hedef göreve göre fine-tune edilir.', 1748044800),
  ('q_cv_04','cat_cv','intermediate', 'Object detection ile image classification arasındaki fark nedir?',               'Classification tüm görüntüye etiket verir; detection nesnelerin konumunu (bounding box) ve etiketini birlikte tahmin eder.', 1748044800),
  ('q_cv_05','cat_cv','expert',       'Semantic segmentation ile instance segmentation farkı nedir?',                   'Semantic her piksele sınıf verir; instance aynı sınıftaki farklı nesneleri ayrı ayrı maskeler.',                  1748044800),
  ('q_cv_06','cat_cv','beginner',     'Data augmentation neden kullanılır?',                                            'Eğitim setini sentetik varyantlarla (döndürme, kırpma vb.) çeşitlendirerek overfitting''i azaltır.',              1748044800),
  ('q_cv_07','cat_cv','intermediate', 'Batch normalization ne sağlar?',                                                 'Her mini-batch''i normalize ederek iç kovaryans kaymasını azaltır ve daha hızlı/stabil eğitim sağlar.',           1748044800),
  ('q_cv_08','cat_cv','expert',       'ResNet''teki skip connection hangi problemi çözer?',                             'Vanishing gradient sorununu çözer; gradientlerin derin katmanlara doğrudan akmasını sağlayan artık bağlantılar ekler.', 1748044800),
  ('q_cv_09','cat_cv','intermediate', 'YOLO algoritmasının diğer detektörlere göre avantajı nedir?',                    'Görüntüyü tek geçişte işler (single-shot); iki aşamalı yöntemlere kıyasla çok daha hızlıdır, gerçek zamanlı kullanıma uygundur.', 1748044800),
  ('q_cv_10','cat_cv','intermediate', 'Feature map''teki kanal sayısı neyi temsil eder?',                               'Her kanal, bir filtre tarafından öğrenilmiş farklı bir özelliği (kenar yönü, renk vb.) temsil eder.',             1748044800);

INSERT OR IGNORE INTO option (id, questionId, text, isCorrect) VALUES
  ('o_cv_01_a','q_cv_01','Yerel özellikleri paylaşılan ağırlıklarla öğrenir',1),
  ('o_cv_01_b','q_cv_01','Görüntüyü düzleştirerek tam bağlı katmana iletir',0),
  ('o_cv_01_c','q_cv_01','Görüntü boyutunu iki katına çıkarır',0),
  ('o_cv_01_d','q_cv_01','Rastgele piksel değerlerini sıfırlar',0),

  ('o_cv_02_a','q_cv_02','Uzamsal boyutu küçülterek öteleme değişmezliği sağlar',1),
  ('o_cv_02_b','q_cv_02','Kanal sayısını artırır',0),
  ('o_cv_02_c','q_cv_02','Görüntüye gürültü ekler',0),
  ('o_cv_02_d','q_cv_02','Aktivasyon fonksiyonu uygular',0),

  ('o_cv_03_a','q_cv_03','Önceden eğitilmiş ağırlıkları alarak hedef göreve fine-tune etmek',1),
  ('o_cv_03_b','q_cv_03','Modeli sıfırdan eğitmek',0),
  ('o_cv_03_c','q_cv_03','Yalnızca veri artırma yapmak',0),
  ('o_cv_03_d','q_cv_03','Modeli küçük bir alt ağa distile etmek',0),

  ('o_cv_04_a','q_cv_04','Detection konum + etiket tahmin eder; classification yalnızca etiket',1),
  ('o_cv_04_b','q_cv_04','İkisi tamamen aynı işi yapar',0),
  ('o_cv_04_c','q_cv_04','Classification daha fazla hesaplama gerektirir',0),
  ('o_cv_04_d','q_cv_04','Detection yalnızca tek nesne tespit eder',0),

  ('o_cv_05_a','q_cv_05','Instance aynı sınıftaki nesneleri ayrı maskeler, semantic sınıf bazlı maskeler',1),
  ('o_cv_05_b','q_cv_05','İkisi aynı sonucu üretir',0),
  ('o_cv_05_c','q_cv_05','Semantic daha ayrıntılı maskeleme yapar',0),
  ('o_cv_05_d','q_cv_05','Instance segmentation yalnızca arka planı ayırır',0),

  ('o_cv_06_a','q_cv_06','Eğitim setini çeşitlendirerek overfitting''i azaltır',1),
  ('o_cv_06_b','q_cv_06','Test setini genişletir',0),
  ('o_cv_06_c','q_cv_06','Model ağırlıklarını rastgele sıfırlar',0),
  ('o_cv_06_d','q_cv_06','Çıkarım hızını artırır',0),

  ('o_cv_07_a','q_cv_07','İç kovaryans kaymasını azaltıp eğitimi stabilize eder',1),
  ('o_cv_07_b','q_cv_07','Dropout ile aynı işlevi görür',0),
  ('o_cv_07_c','q_cv_07','Yalnızca son katmanda uygulanır',0),
  ('o_cv_07_d','q_cv_07','Model parametr sayısını yarıya indirir',0),

  ('o_cv_08_a','q_cv_08','Vanishing gradient sorununu skip connection ile çözer',1),
  ('o_cv_08_b','q_cv_08','Her katmanda dropout uygular',0),
  ('o_cv_08_c','q_cv_08','Daha az katman kullanır',0),
  ('o_cv_08_d','q_cv_08','Yalnızca küçük görüntüler için tasarlanmıştır',0),

  ('o_cv_09_a','q_cv_09','Tek geçişte işleyerek gerçek zamanlı hız sağlar',1),
  ('o_cv_09_b','q_cv_09','Daha yüksek doğruluk sağlar',0),
  ('o_cv_09_c','q_cv_09','Yalnızca tek nesne tespit eder',0),
  ('o_cv_09_d','q_cv_09','GPU gerektirmez',0),

  ('o_cv_10_a','q_cv_10','Her kanal farklı bir öğrenilmiş özelliği temsil eder',1),
  ('o_cv_10_b','q_cv_10','Görüntünün renk kanallarına eşittir',0),
  ('o_cv_10_c','q_cv_10','Batch boyutunu gösterir',0),
  ('o_cv_10_d','q_cv_10','Görüntünün çözünürlüğüdür',0);

-- ─── Derin Öğrenme — 10 soru ─────────────────────────────────────────────────

INSERT OR IGNORE INTO question (id, categoryId, difficulty, text, explanation, createdAt) VALUES
  ('q_dl_01','cat_dl','intermediate', 'Backpropagation algoritması ne hesaplar?',                                       'Her parametre için kayıp fonksiyonunun gradientini zincir kuralıyla hesaplar; bu gradientlerle ağırlıklar güncellenir.', 1748044800),
  ('q_dl_02','cat_dl','beginner',     'ReLU aktivasyon fonksiyonunun sigmoid''e göre avantajı nedir?',                  'Pozitif değerlerde vanishing gradient sorunu yaşamaz ve hesaplama açısından çok daha hızlıdır.',                    1748044800),
  ('q_dl_03','cat_dl','intermediate', 'Dropout eğitim sırasında ne yapar?',                                            'Rastgele nöronları geçici olarak kapatarak modelin tek bir özelliğe aşırı bağımlı olmasını önler (regularization).', 1748044800),
  ('q_dl_04','cat_dl','intermediate', 'Mini-batch gradient descent''in tam GD''ye göre avantajı nedir?',                'Hesaplama verimliliği sağlar ve gradient gürültüsü yerel minimumlardan kaçmaya yardımcı olur.',                     1748044800),
  ('q_dl_05','cat_dl','beginner',     'Learning rate schedule ne işe yarar?',                                          'Eğitim boyunca öğrenme hızını azaltarak başlangıçta hızlı, sonunda ince ayar yapılmasını sağlar.',               1748044800),
  ('q_dl_06','cat_dl','expert',       'GAN eğitiminde en yaygın karşılaşılan sorun nedir?',                            'Mode collapse: generator çeşitlilik kaybederek her zaman benzer örnekler üretir; discriminator da ayırt edemez hale gelir.', 1748044800),
  ('q_dl_07','cat_dl','intermediate', 'LSTM''nin vanilla RNN''ye göre üstünlüğü nedir?',                               'Cell state sayesinde uzun vadeli bağımlılıkları hatırlayabilir; forget/input/output kapıları vanishing gradient sorununu azaltır.', 1748044800),
  ('q_dl_08','cat_dl','expert',       'Vanishing gradient problemi neden oluşur?',                                      'Derin ağlarda sigmoid gibi fonksiyonlar zincir kuralıyla çarpılırken gradientler üstel olarak küçülür; erken katmanlar öğrenemez.', 1748044800),
  ('q_dl_09','cat_dl','intermediate', 'Adam optimizer''ın momentum ve RMSProp''tan farkı nedir?',                       'Adam her iki yöntemi birleştirir: birinci moment (momentum) ve ikinci moment (adaptif learning rate) birlikte kullanılır.', 1748044800),
  ('q_dl_10','cat_dl','beginner',     'Early stopping ne zaman devreye girer?',                                        'Validation kaybı artmaya başladığında eğitim durdurulur; aşırı uyumu önlemenin basit ve etkili bir yoludur.',    1748044800);

INSERT OR IGNORE INTO option (id, questionId, text, isCorrect) VALUES
  ('o_dl_01_a','q_dl_01','Zincir kuralıyla her parametrenin gradientini hesaplar',1),
  ('o_dl_01_b','q_dl_01','Ağırlıkları rastgele günceller',0),
  ('o_dl_01_c','q_dl_01','İleri geçiş sırasında aktivasyonları normalizer',0),
  ('o_dl_01_d','q_dl_01','En iyi mimaride otomatik arar',0),

  ('o_dl_02_a','q_dl_02','Pozitif değerlerde vanishing gradient yaşamaz ve hızlıdır',1),
  ('o_dl_02_b','q_dl_02','Çıktıyı 0-1 arasına sıkıştırır',0),
  ('o_dl_02_c','q_dl_02','Negatif değerleri koruduğu için daha bilgilendiricidir',0),
  ('o_dl_02_d','q_dl_02','Daha az parametreye ihtiyaç duyar',0),

  ('o_dl_03_a','q_dl_03','Rastgele nöronları kapatarak aşırı bağımlılığı önler',1),
  ('o_dl_03_b','q_dl_03','Test sırasında da uygulanır',0),
  ('o_dl_03_c','q_dl_03','Gradient hesaplamasını hızlandırır',0),
  ('o_dl_03_d','q_dl_03','Katman sayısını azaltır',0),

  ('o_dl_04_a','q_dl_04','Verimli hesaplama ve yerel minimumlardan kaçmayı kolaylaştırır',1),
  ('o_dl_04_b','q_dl_04','Her zaman tam GD''den daha doğru sonuç verir',0),
  ('o_dl_04_c','q_dl_04','Daha fazla bellek kullanır',0),
  ('o_dl_04_d','q_dl_04','Yalnızca küçük veri setlerinde kullanılır',0),

  ('o_dl_05_a','q_dl_05','Başlangıçta hızlı, sonunda ince ayar için öğrenme hızını azaltır',1),
  ('o_dl_05_b','q_dl_05','Model kapasitesini dinamik olarak artırır',0),
  ('o_dl_05_c','q_dl_05','Veri artırma zamanlamasını belirler',0),
  ('o_dl_05_d','q_dl_05','Dropout oranını otomatik ayarlar',0),

  ('o_dl_06_a','q_dl_06','Mode collapse: generator çeşitlilik kaybeder',1),
  ('o_dl_06_b','q_dl_06','Discriminator hiç öğrenemez',0),
  ('o_dl_06_c','q_dl_06','Eğitim çok yavaş ilerler',0),
  ('o_dl_06_d','q_dl_06','Generator her zaman gerçekçi örnekler üretir',0),

  ('o_dl_07_a','q_dl_07','Cell state ile uzun vadeli bağımlılıkları hatırlar',1),
  ('o_dl_07_b','q_dl_07','Daha az parametre kullanır',0),
  ('o_dl_07_c','q_dl_07','Yalnızca sabit uzunluklu diziler için çalışır',0),
  ('o_dl_07_d','q_dl_07','Paralel hesaplamaya olanak tanır',0),

  ('o_dl_08_a','q_dl_08','Sigmoid türevleri zincir kuralıyla çarpılırken üstel küçülür',1),
  ('o_dl_08_b','q_dl_08','Çok büyük learning rate nedeniyle oluşur',0),
  ('o_dl_08_c','q_dl_08','Yalnızca RNN''lerde görülür',0),
  ('o_dl_08_d','q_dl_08','Batch normalization kullanıldığında artar',0),

  ('o_dl_09_a','q_dl_09','Momentum ve adaptif learning rate''i birleştirir',1),
  ('o_dl_09_b','q_dl_09','Yalnızca birinci moment (momentum) kullanır',0),
  ('o_dl_09_c','q_dl_09','Sabit learning rate ile çalışır',0),
  ('o_dl_09_d','q_dl_09','Gradient''i tamamen ortalar',0),

  ('o_dl_10_a','q_dl_10','Validation kaybı artmaya başladığında eğitim durdurulur',1),
  ('o_dl_10_b','q_dl_10','Eğitim kaybı sıfıra ulaştığında durdurulur',0),
  ('o_dl_10_c','q_dl_10','Belirli bir epoch sayısına ulaşıldığında durdurulur',0),
  ('o_dl_10_d','q_dl_10','Learning rate belirli bir değerin altına düştüğünde durdurulur',0);

-- ─── MLOps — 10 soru ─────────────────────────────────────────────────────────

INSERT OR IGNORE INTO question (id, categoryId, difficulty, text, explanation, createdAt) VALUES
  ('q_ops_01','cat_mlops','beginner',     'MLOps''un temel amacı nedir?',                                                   'ML modellerini geliştirme, dağıtım ve izleme süreçlerini otomatize ve güvenilir hale getirmektir.',                1748044800),
  ('q_ops_02','cat_mlops','intermediate', 'Model registry ne işe yarar?',                                                    'Modellerin versiyonlarını, metadatasını ve artifact''larını merkezi olarak depolar; üretime alınacak versiyon buradan seçilir.', 1748044800),
  ('q_ops_03','cat_mlops','intermediate', 'Feature store''un ML pipeline''ındaki rolü nedir?',                               'Eğitim ve çıkarım sırasında aynı özelliklerin hesaplandığını garanti eder; özellik tutarsızlığını (training-serving skew) önler.', 1748044800),
  ('q_ops_04','cat_mlops','intermediate', 'ML''de CI/CD pipeline neyi otomatize eder?',                                     'Kod değişikliklerinde model yeniden eğitimi, test ve dağıtımını otomatik tetikleyerek manuel adımları ortadan kaldırır.', 1748044800),
  ('q_ops_05','cat_mlops','intermediate', 'Data drift ile concept drift arasındaki fark nedir?',                             'Data drift: girdi dağılımı değişir. Concept drift: girdi-çıktı ilişkisi değişir; model hâlâ eski örüntüyü öğrenmiştir.', 1748044800),
  ('q_ops_06','cat_mlops','beginner',     'DVC (Data Version Control) ne için kullanılır?',                                  'Veri setlerini ve model artifact''larını Git benzeri şekilde versiyon kontrolüne alır; deneylerin tekrarlanabilirliğini sağlar.', 1748044800),
  ('q_ops_07','cat_mlops','intermediate', 'A/B testing ML modellerinde nasıl uygulanır?',                                    'Kullanıcı trafiği iki modele (kontrol ve deney) bölünür; performans metrikleri istatistiksel olarak karşılaştırılır.', 1748044800),
  ('q_ops_08','cat_mlops','intermediate', 'Model monitoring''de hangi metrikler takip edilmelidir?',                         'Tahmin dağılımı, veri drift, gecikme ve iş metrikleri (dönüşüm, hata oranı) izlenmelidir.',                         1748044800),
  ('q_ops_09','cat_mlops','beginner',     'ML modellerini container''da çalıştırmanın avantajı nedir?',                     'Bağımlılıkları izole eder; geliştirme, test ve üretim ortamları arasında tutarlı çalışma ortamı sağlar.',           1748044800),
  ('q_ops_10','cat_mlops','intermediate', 'MLflow''un temel bileşenleri nelerdir?',                                         'Tracking (deney takibi), Projects (tekrarlanabilir çalıştırma), Models (model kaydı) ve Model Registry bileşenlerinden oluşur.', 1748044800);

INSERT OR IGNORE INTO option (id, questionId, text, isCorrect) VALUES
  ('o_ops_01_a','q_ops_01','ML süreçlerini otomatize ve güvenilir hale getirmek',1),
  ('o_ops_01_b','q_ops_01','Yalnızca model eğitimini hızlandırmak',0),
  ('o_ops_01_c','q_ops_01','Veri toplama sürecini yönetmek',0),
  ('o_ops_01_d','q_ops_01','Hiperparametre optimizasyonu yapmak',0),

  ('o_ops_02_a','q_ops_02','Model versiyonlarını ve artifact''ları merkezi depolar',1),
  ('o_ops_02_b','q_ops_02','Modeli gerçek zamanlı eğitir',0),
  ('o_ops_02_c','q_ops_02','Özellik hesaplamalarını önbelleğe alır',0),
  ('o_ops_02_d','q_ops_02','Veri ön işleme pipeline''ı yönetir',0),

  ('o_ops_03_a','q_ops_03','Eğitim ve çıkarımda aynı özellikleri garanti eder',1),
  ('o_ops_03_b','q_ops_03','Modeli gerçek zamanlı yeniden eğitir',0),
  ('o_ops_03_c','q_ops_03','Ham veriyi depolar',0),
  ('o_ops_03_d','q_ops_03','A/B test sonuçlarını saklar',0),

  ('o_ops_04_a','q_ops_04','Yeniden eğitim, test ve dağıtımı otomatik tetikler',1),
  ('o_ops_04_b','q_ops_04','Yalnızca kod kalite kontrolü yapar',0),
  ('o_ops_04_c','q_ops_04','Veri toplama işlemini otomatize eder',0),
  ('o_ops_04_d','q_ops_04','Model hiperparametrelerini otomatik seçer',0),

  ('o_ops_05_a','q_ops_05','Data drift girdi dağılımını, concept drift ilişkiyi etkiler',1),
  ('o_ops_05_b','q_ops_05','İkisi aynı şeydir',0),
  ('o_ops_05_c','q_ops_05','Concept drift yalnızca eğitim verisinde görülür',0),
  ('o_ops_05_d','q_ops_05','Data drift model performansını etkilemez',0),

  ('o_ops_06_a','q_ops_06','Veri setlerini ve artifact''ları versiyon kontrolüne alır',1),
  ('o_ops_06_b','q_ops_06','Model dağıtımını otomatize eder',0),
  ('o_ops_06_c','q_ops_06','Gerçek zamanlı veri akışı sağlar',0),
  ('o_ops_06_d','q_ops_06','Hiperparametre aramalarını kaydeder',0),

  ('o_ops_07_a','q_ops_07','Trafiği iki modele bölerek istatistiksel karşılaştırma yapar',1),
  ('o_ops_07_b','q_ops_07','Modeli yalnızca bir kullanıcı grubuna sunar',0),
  ('o_ops_07_c','q_ops_07','Modelleri paralel eğitir',0),
  ('o_ops_07_d','q_ops_07','Çevrimdışı değerlendirme yöntemidir',0),

  ('o_ops_08_a','q_ops_08','Tahmin dağılımı, veri drift, gecikme ve iş metrikleri',1),
  ('o_ops_08_b','q_ops_08','Yalnızca model doğruluğu',0),
  ('o_ops_08_c','q_ops_08','Yalnızca sistem CPU/RAM kullanımı',0),
  ('o_ops_08_d','q_ops_08','Yalnızca eğitim süresi',0),

  ('o_ops_09_a','q_ops_09','Ortamlar arası tutarlılık ve izolasyon sağlar',1),
  ('o_ops_09_b','q_ops_09','Model eğitimini hızlandırır',0),
  ('o_ops_09_c','q_ops_09','GPU kullanımını zorunlu kılar',0),
  ('o_ops_09_d','q_ops_09','Veri setini sıkıştırır',0),

  ('o_ops_10_a','q_ops_10','Tracking, Projects, Models ve Model Registry',1),
  ('o_ops_10_b','q_ops_10','Yalnızca deney takibi bileşeni vardır',0),
  ('o_ops_10_c','q_ops_10','Veri versiyonlama ve model izleme',0),
  ('o_ops_10_d','q_ops_10','CI/CD pipeline yönetimi',0);
