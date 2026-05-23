export type SeedOption = { text: string; isCorrect: boolean };
export type SeedQuestion = {
  text: string;
  explanation: string;
  difficulty: "beginner" | "intermediate" | "expert";
  options: SeedOption[];
};
export type SeedCategory = {
  name: string;
  slug: string;
  description: string;
  questions: SeedQuestion[];
};

export const SEED_DATA: SeedCategory[] = [
  {
    name: "ML Temelleri",
    slug: "ml-temelleri",
    description: "Makine öğrenmesinin temel kavramları",
    questions: [
      {
        text: "Gözetimli öğrenmede (supervised learning) eğitim verisi nasıl olmalıdır?",
        explanation: "Gözetimli öğrenmede her örnek bir girdi ve ona karşılık gelen etiket (label) içermelidir. Model bu çiftleri kullanarak öğrenir.",
        difficulty: "beginner",
        options: [
          { text: "Sadece girdilerden oluşmalıdır", isCorrect: false },
          { text: "Girdi-etiket çiftlerinden oluşmalıdır", isCorrect: true },
          { text: "Sadece etiketlerden oluşmalıdır", isCorrect: false },
          { text: "Herhangi bir yapıda olabilir", isCorrect: false },
        ],
      },
      {
        text: "Overfitting (aşırı öğrenme) nedir?",
        explanation: "Overfitting, modelin eğitim verisini çok iyi öğrenmesi ancak yeni verilere genelleme yapamamasıdır. Yüksek varyans ile karakterizedir.",
        difficulty: "beginner",
        options: [
          { text: "Modelin eğitim verisinde düşük performans göstermesi", isCorrect: false },
          { text: "Modelin eğitim verisini ezberleyip test verisinde başarısız olması", isCorrect: true },
          { text: "Modelin hiç öğrenememesi", isCorrect: false },
          { text: "Modelin çok hızlı öğrenmesi", isCorrect: false },
        ],
      },
      {
        text: "Cross-validation'ın amacı nedir?",
        explanation: "Cross-validation, modelin genelleme performansını daha güvenilir şekilde ölçmek için veriyi birden fazla train/test bölümüne ayırır.",
        difficulty: "intermediate",
        options: [
          { text: "Modeli daha hızlı eğitmek", isCorrect: false },
          { text: "Modelin genelleme performansını güvenilir şekilde değerlendirmek", isCorrect: true },
          { text: "Veri boyutunu artırmak", isCorrect: false },
          { text: "Overfitting'i tamamen ortadan kaldırmak", isCorrect: false },
        ],
      },
      {
        text: "Bias-Variance tradeoff'ta yüksek bias ne anlama gelir?",
        explanation: "Yüksek bias (önyargı) underfitting'e işaret eder: model, veriyi yeterince öğrenememektedir. Hem eğitim hem test hatası yüksektir.",
        difficulty: "intermediate",
        options: [
          { text: "Model çok karmaşık", isCorrect: false },
          { text: "Model veriyi yetersiz öğreniyor (underfitting)", isCorrect: true },
          { text: "Model test verisinde çok başarılı", isCorrect: false },
          { text: "Model aşırı öğreniyor", isCorrect: false },
        ],
      },
      {
        text: "Gradient Descent'te learning rate çok yüksek olursa ne olur?",
        explanation: "Çok yüksek learning rate, optimizasyonun minimum yerine ıraksamasına (divergence) yol açar. Loss fonksiyonu azalmak yerine artar veya salınır.",
        difficulty: "intermediate",
        options: [
          { text: "Model çok yavaş öğrenir", isCorrect: false },
          { text: "Optimizasyon ıraksayabilir veya salınabilir", isCorrect: true },
          { text: "Overfitting oluşur", isCorrect: false },
          { text: "Gradient sıfıra yaklaşır", isCorrect: false },
        ],
      },
      {
        text: "ROC-AUC skoru 0.5 olan bir model ne anlama gelir?",
        explanation: "AUC=0.5, modelin rastgele tahmin kadar başarılı olduğu anlamına gelir. Bu pratik bir değer taşımaz.",
        difficulty: "beginner",
        options: [
          { text: "Model mükemmel ayırt ediyor", isCorrect: false },
          { text: "Model rastgele tahmin kadar başarılı", isCorrect: true },
          { text: "Model tamamen yanlış tahmin ediyor", isCorrect: false },
          { text: "Model veriyi ezberliyor", isCorrect: false },
        ],
      },
      {
        text: "L1 regularization (Lasso) hangi özelliği ile öne çıkar?",
        explanation: "L1 regularization, bazı ağırlıkları tam olarak sıfıra iterek otomatik feature selection yapar. Sparse (seyrek) modeller üretir.",
        difficulty: "expert",
        options: [
          { text: "Tüm ağırlıkları küçültür ama sıfırlamaz", isCorrect: false },
          { text: "Bazı ağırlıkları tam sıfıra iterek feature selection yapar", isCorrect: true },
          { text: "Sadece büyük ağırlıkları cezalandırır", isCorrect: false },
          { text: "Gradient'i normalize eder", isCorrect: false },
        ],
      },
      {
        text: "Feature scaling neden önemlidir?",
        explanation: "Feature scaling, farklı ölçeklerdeki özelliklerin gradient descent veya mesafeye dayalı algoritmalar üzerindeki etkisini dengeler. KNN ve SVM için kritiktir.",
        difficulty: "beginner",
        options: [
          { text: "Veri boyutunu azaltır", isCorrect: false },
          { text: "Farklı ölçekteki özelliklerin algoritmalara etkisini dengeler", isCorrect: true },
          { text: "Overfitting'i önler", isCorrect: false },
          { text: "Eğitim süresini kısaltır her zaman", isCorrect: false },
        ],
      },
      {
        text: "Confusion matrix'te precision nasıl hesaplanır?",
        explanation: "Precision = TP / (TP + FP). Modelin pozitif tahminlerinin ne kadarının gerçekten pozitif olduğunu gösterir.",
        difficulty: "intermediate",
        options: [
          { text: "TP / (TP + FN)", isCorrect: false },
          { text: "TP / (TP + FP)", isCorrect: true },
          { text: "TN / (TN + FP)", isCorrect: false },
          { text: "(TP + TN) / Total", isCorrect: false },
        ],
      },
      {
        text: "Ensemble yöntemlerde bagging'in temel fikri nedir?",
        explanation: "Bagging (Bootstrap Aggregating), farklı bootstrap örneklemleri üzerinde aynı model tipi eğiterek variance'ı azaltır. Random Forest tipik bir örneğidir.",
        difficulty: "expert",
        options: [
          { text: "Farklı modelleri sıralı olarak birleştirmek", isCorrect: false },
          { text: "Bootstrap örneklemleriyle paralel model eğitip tahminleri birleştirmek", isCorrect: true },
          { text: "En iyi modeli seçmek", isCorrect: false },
          { text: "Gradient boosting uygulamak", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "NLP",
    slug: "nlp",
    description: "Doğal Dil İşleme teknikleri ve modelleri",
    questions: [
      {
        text: "TF-IDF'te IDF bileşeni neyi ölçer?",
        explanation: "IDF (Inverse Document Frequency), bir kelimenin tüm corpus genelinde ne kadar nadir olduğunu ölçer. Nadir kelimeler daha yüksek IDF değeri alır.",
        difficulty: "beginner",
        options: [
          { text: "Kelimenin bir belgede kaç kez geçtiğini", isCorrect: false },
          { text: "Kelimenin corpus genelinde ne kadar nadir olduğunu", isCorrect: true },
          { text: "Belgedeki toplam kelime sayısını", isCorrect: false },
          { text: "Kelimenin anlamsal benzerliğini", isCorrect: false },
        ],
      },
      {
        text: "BERT'in önceki dil modellerinden temel farkı nedir?",
        explanation: "BERT, Bidirectional Encoder Representations kullanır: bir token'ı hem solundaki hem sağındaki bağlamı dikkate alarak temsil eder. Bu çift yönlü dikkat mekanizması önceki tek yönlü modellere üstünlük sağlar.",
        difficulty: "intermediate",
        options: [
          { text: "Daha büyük bir vocabularye sahip olması", isCorrect: false },
          { text: "Çift yönlü bağlamı kullanarak token temsilleri öğrenmesi", isCorrect: true },
          { text: "Sadece sınıflandırma görevleri için tasarlanmış olması", isCorrect: false },
          { text: "RNN mimarisi kullanması", isCorrect: false },
        ],
      },
      {
        text: "Attention mekanizmasında 'Query, Key, Value' ne işe yarar?",
        explanation: "Query, hangi bilgiye bakıldığını; Key, her token'ın ne sunduğunu; Value, gerçekten aktarılan bilgiyi temsil eder. Attention skoru Query-Key benzerliğiyle hesaplanır.",
        difficulty: "expert",
        options: [
          { text: "Veri ön işleme adımlarını tanımlar", isCorrect: false },
          { text: "Query-Key benzerliğiyle hangi Value'ların dikkate alınacağını belirler", isCorrect: true },
          { text: "Gradient hesaplamasını kolaylaştırır", isCorrect: false },
          { text: "Positional encoding sağlar", isCorrect: false },
        ],
      },
      {
        text: "Word2Vec Skip-gram modeli ne öğrenir?",
        explanation: "Skip-gram, merkez kelimeden bağlam kelimelerini tahmin etmeyi öğrenerek kelimelerin yoğun vektör temsillerini (embeddings) elde eder.",
        difficulty: "intermediate",
        options: [
          { text: "Bağlam kelimelerinden merkez kelimeyi tahmin eder", isCorrect: false },
          { text: "Merkez kelimeden bağlam kelimelerini tahmin eder", isCorrect: true },
          { text: "Cümle sınırlarını tespit eder", isCorrect: false },
          { text: "Dilbilgisi kurallarını öğrenir", isCorrect: false },
        ],
      },
      {
        text: "Named Entity Recognition (NER) hangi görevi yapar?",
        explanation: "NER, metindeki kişi adı, yer adı, kuruluş, tarih gibi varlıkları tanımlayıp sınıflandırır.",
        difficulty: "beginner",
        options: [
          { text: "Metni dillere göre sınıflandırır", isCorrect: false },
          { text: "Metindeki özel varlıkları (kişi, yer, kuruluş) tanımlar", isCorrect: true },
          { text: "Metnin duygusunu analiz eder", isCorrect: false },
          { text: "Cümleleri özetler", isCorrect: false },
        ],
      },
      {
        text: "Tokenization sürecinde 'subword tokenization' neden kullanılır?",
        explanation: "Subword tokenization (BPE, WordPiece), bilinmeyen kelimeleri (OOV) alt birimlerine bölerek daha küçük vocabulary ile geniş dil kapsamı sağlar.",
        difficulty: "intermediate",
        options: [
          { text: "İşlemi hızlandırmak için", isCorrect: false },
          { text: "OOV problemini azaltmak ve vocabulary boyutunu yönetmek için", isCorrect: true },
          { text: "Dilbilgisi ağaçları oluşturmak için", isCorrect: false },
          { text: "Cümle sınırlarını bulmak için", isCorrect: false },
        ],
      },
      {
        text: "BLEU skoru ne değerlendirir?",
        explanation: "BLEU (Bilingual Evaluation Understudy), makine çevirisi çıktısını referans çevirilerle n-gram örtüşmesi üzerinden karşılaştırarak değerlendirir.",
        difficulty: "intermediate",
        options: [
          { text: "Modelin eğitim kaybını", isCorrect: false },
          { text: "Makine çevirisi kalitesini n-gram eşleşmesiyle", isCorrect: true },
          { text: "Duygu analizi doğruluğunu", isCorrect: false },
          { text: "Tokenization kalitesini", isCorrect: false },
        ],
      },
      {
        text: "Transformer mimarisinde Positional Encoding neden gereklidir?",
        explanation: "Self-attention mekanizması kelimelerin sırasını bilmez. Positional Encoding, token pozisyonlarını embedding'e ekleyerek sıra bilgisini modele verir.",
        difficulty: "expert",
        options: [
          { text: "Gradient'in akmasını sağlar", isCorrect: false },
          { text: "Self-attention'ın görmediği pozisyon bilgisini modele ekler", isCorrect: true },
          { text: "Vocabulary boyutunu azaltır", isCorrect: false },
          { text: "Multi-head attention'ı mümkün kılar", isCorrect: false },
        ],
      },
      {
        text: "Zero-shot classification ne demektir?",
        explanation: "Zero-shot classification, modelin hiç görmediği sınıfları sınıflandırabilmesini ifade eder. Model, sınıf açıklamalarını anlayarak genelleme yapar.",
        difficulty: "expert",
        options: [
          { text: "Sıfır eğitim verisiyle hiçbir şey tahmin etmek", isCorrect: false },
          { text: "Eğitimde görülmemiş sınıfları açıklama kullanarak tahmin etmek", isCorrect: true },
          { text: "Modeli sıfırlamak", isCorrect: false },
          { text: "İlk epoch'ta değerlendirme yapmak", isCorrect: false },
        ],
      },
      {
        text: "Sentiment analysis (duygu analizi) hangi çıktıyı üretir?",
        explanation: "Duygu analizi, metnin genel duygusal tonunu (pozitif, negatif, nötr) veya daha ayrıntılı duygu kategorilerini sınıflandırır.",
        difficulty: "beginner",
        options: [
          { text: "Metnin dilini tespit eder", isCorrect: false },
          { text: "Metnin duygusal tonunu sınıflandırır (pozitif/negatif/nötr)", isCorrect: true },
          { text: "Metinden özet çıkarır", isCorrect: false },
          { text: "Metindeki varlıkları etiketler", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "Computer Vision",
    slug: "computer-vision",
    description: "Görüntü işleme ve bilgisayarlı görü",
    questions: [
      {
        text: "CNN'de pooling katmanının amacı nedir?",
        explanation: "Pooling (havuzlama) katmanı, uzamsal boyutları küçülterek hesaplama yükünü azaltır ve translasyon değişmezliği (translation invariance) sağlar.",
        difficulty: "beginner",
        options: [
          { text: "Görüntüye renk ekler", isCorrect: false },
          { text: "Uzamsal boyutu küçülterek translation invariance sağlar", isCorrect: true },
          { text: "Gradient'i sıfırlar", isCorrect: false },
          { text: "Feature map sayısını artırır", isCorrect: false },
        ],
      },
      {
        text: "Object detection ile image classification arasındaki temel fark nedir?",
        explanation: "Image classification yalnızca 'ne var?' sorusunu yanıtlarken, object detection hem 'ne var?' hem de 'nerede?' sorularını bounding box ile yanıtlar.",
        difficulty: "beginner",
        options: [
          { text: "İkisi aynı şeydir", isCorrect: false },
          { text: "Object detection nesneleri konumlandırır; classification sadece sınıf tahmin eder", isCorrect: true },
          { text: "Classification daha zordur", isCorrect: false },
          { text: "Object detection daha az veri gerektirir", isCorrect: false },
        ],
      },
      {
        text: "Transfer learning'de 'fine-tuning' ne anlama gelir?",
        explanation: "Fine-tuning, önceden eğitilmiş bir modelin ağırlıklarını yeni görev için düşük öğrenme hızıyla yeniden eğitmek demektir. Özellikle son katmanlar güncellenir.",
        difficulty: "intermediate",
        options: [
          { text: "Modeli sıfırdan eğitmek", isCorrect: false },
          { text: "Önceden eğitilmiş ağırlıkları yeni görev için ince ayarlamak", isCorrect: true },
          { text: "Sadece son katmanı dondurmak", isCorrect: false },
          { text: "Verinin ön işlenmesi", isCorrect: false },
        ],
      },
      {
        text: "Batch normalization hangi problemi çözer?",
        explanation: "Batch normalization, her mini-batch'te aktivasyonları normalize ederek internal covariate shift sorununu azaltır ve eğitimi hızlandırır, daha kararlı hale getirir.",
        difficulty: "intermediate",
        options: [
          { text: "Overfitting'i doğrudan önler", isCorrect: false },
          { text: "Internal covariate shift'i azaltarak eğitimi stabilize eder", isCorrect: true },
          { text: "Görüntü boyutunu standartlaştırır", isCorrect: false },
          { text: "Loss fonksiyonunu seçer", isCorrect: false },
        ],
      },
      {
        text: "GAN'da (Generative Adversarial Network) generator ve discriminator nasıl çalışır?",
        explanation: "Generator sahte veri üretir; discriminator gerçek mi sahte mi ayırt etmeye çalışır. İkisi rekabet ederek generator gerçekçi veri üretmeyi öğrenir.",
        difficulty: "expert",
        options: [
          { text: "İkisi aynı veriyi işler, farklı çıktı üretir", isCorrect: false },
          { text: "Generator sahte üretir, discriminator gerçek/sahte ayırt eder; adversarial eğitim", isCorrect: true },
          { text: "Generator sınıflandırma yapar, discriminator üretir", isCorrect: false },
          { text: "Sadece discriminator eğitilir", isCorrect: false },
        ],
      },
      {
        text: "ResNet'in katkısı olan 'skip connection' ne işe yarar?",
        explanation: "Skip connection (artık bağlantı), katmanları atlayarak gradyan akışını kolaylaştırır ve vanishing gradient problemini büyük ölçüde çözer. Çok derin ağlar eğitmeyi mümkün kılar.",
        difficulty: "expert",
        options: [
          { text: "Hesaplama maliyetini azaltır", isCorrect: false },
          { text: "Gradient akışını kolaylaştırarak derin ağların eğitimini mümkün kılar", isCorrect: true },
          { text: "Feature map sayısını ikiye katlar", isCorrect: false },
          { text: "Dropout yerine kullanılır", isCorrect: false },
        ],
      },
      {
        text: "Semantic segmentation ile instance segmentation arasındaki fark nedir?",
        explanation: "Semantic segmentation her piksele sınıf etiketler (iki araç aynı renkle). Instance segmentation ise her nesne örneğini ayrı ayrı maskeleyerek iki aracı da farklı gösterir.",
        difficulty: "expert",
        options: [
          { text: "Semantic daha hızlıdır", isCorrect: false },
          { text: "Instance segmentation aynı sınıftaki farklı nesneleri de ayırt eder", isCorrect: true },
          { text: "Instance sadece arka planı maskeler", isCorrect: false },
          { text: "İkisi aynı çıktıyı üretir", isCorrect: false },
        ],
      },
      {
        text: "Data augmentation neden kullanılır?",
        explanation: "Data augmentation, eğitim verisini döndürme, kırpma, renk değişimi gibi dönüşümlerle yapay olarak artırarak modelin genelleme kapasitesini yükseltir.",
        difficulty: "beginner",
        options: [
          { text: "Test verisini artırmak için", isCorrect: false },
          { text: "Eğitim verisini çoğaltarak genellemeyi artırmak için", isCorrect: true },
          { text: "Modeli küçültmek için", isCorrect: false },
          { text: "Inference süresini azaltmak için", isCorrect: false },
        ],
      },
      {
        text: "IoU (Intersection over Union) ne ölçer?",
        explanation: "IoU, tahmin edilen bounding box ile gerçek bounding box'ın örtüşme oranını ölçer. Object detection kalitesini değerlendirmede kullanılan temel metriktir.",
        difficulty: "intermediate",
        options: [
          { text: "Sınıflandırma doğruluğunu", isCorrect: false },
          { text: "Tahmin edilen ve gerçek bounding box örtüşme oranını", isCorrect: true },
          { text: "Modelin hızını", isCorrect: false },
          { text: "Görüntü kalitesini", isCorrect: false },
        ],
      },
      {
        text: "Depthwise separable convolution'ın avantajı nedir?",
        explanation: "Depthwise separable convolution, standart konvolüsyonu iki adıma bölerek (depthwise + pointwise) hesaplama maliyetini önemli ölçüde azaltır. MobileNet'te kullanılır.",
        difficulty: "expert",
        options: [
          { text: "Daha yüksek doğruluk sağlar", isCorrect: false },
          { text: "Standart konvolüsyona göre çok daha az hesaplama gerektirir", isCorrect: true },
          { text: "Daha fazla kanal üretir", isCorrect: false },
          { text: "Sadece 1x1 kernel kullanır", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "Derin Öğrenme",
    slug: "derin-ogrenme",
    description: "Derin sinir ağları ve öğrenme yöntemleri",
    questions: [
      {
        text: "Vanishing gradient problemi nedir?",
        explanation: "Vanishing gradient, geri yayılımda (backpropagation) gradyanların derin ağ katmanlarından geçerken üstel olarak küçülmesidir. Erken katmanlar yavaş güncellenir.",
        difficulty: "intermediate",
        options: [
          { text: "Gradyanların çok büyük olması", isCorrect: false },
          { text: "Gradyanların derin katmanlarda üstel küçülerek kaybolması", isCorrect: true },
          { text: "Loss fonksiyonunun sıfır olması", isCorrect: false },
          { text: "Ağırlıkların negatif olması", isCorrect: false },
        ],
      },
      {
        text: "ReLU aktivasyon fonksiyonunun sigmoid'e göre avantajı nedir?",
        explanation: "ReLU (Rectified Linear Unit), pozitif değerlerde sabit gradyan sağladığı için vanishing gradient sorununu azaltır ve sigmoid/tanh'a göre çok daha hızlı eğitim sunar.",
        difficulty: "beginner",
        options: [
          { text: "Çıktıyı 0-1 arasına sıkıştırır", isCorrect: false },
          { text: "Vanishing gradient'i azaltır ve hesaplama açısından verimlidir", isCorrect: true },
          { text: "Negatif değerleri güçlendirir", isCorrect: false },
          { text: "Olasılık çıktısı verir", isCorrect: false },
        ],
      },
      {
        text: "Dropout regularization nasıl çalışır?",
        explanation: "Dropout, eğitim sırasında rastgele nöronları belirli bir olasılıkla devre dışı bırakır. Bu, ağı daha dayanıklı ve genelleyici yapar; co-adaptation'ı önler.",
        difficulty: "beginner",
        options: [
          { text: "Ağırlıkları sıfırlar", isCorrect: false },
          { text: "Eğitimde rastgele nöronları devre dışı bırakarak genellemeyi artırır", isCorrect: true },
          { text: "Katman sayısını azaltır", isCorrect: false },
          { text: "Learning rate'i düşürür", isCorrect: false },
        ],
      },
      {
        text: "Adam optimizer'ın SGD'ye göre farkı nedir?",
        explanation: "Adam, birinci ve ikinci moment tahminlerini (momentum + RMSProp) birleştirerek her parametre için uyarlanabilir (adaptive) learning rate kullanır.",
        difficulty: "intermediate",
        options: [
          { text: "Sabit learning rate kullanır", isCorrect: false },
          { text: "Her parametre için uyarlanabilir learning rate hesaplar", isCorrect: true },
          { text: "Sadece büyük gradyanları günceller", isCorrect: false },
          { text: "Batch boyutunu otomatik seçer", isCorrect: false },
        ],
      },
      {
        text: "LSTM hangi problemi çözmek için geliştirildi?",
        explanation: "LSTM (Long Short-Term Memory), standart RNN'lerin uzun vadeli bağımlılıkları öğrenirken yaşadığı vanishing gradient sorununu gate mekanizmaları ile çözer.",
        difficulty: "intermediate",
        options: [
          { text: "Görüntü sınıflandırma", isCorrect: false },
          { text: "RNN'deki uzun vadeli bağımlılık ve vanishing gradient sorunu", isCorrect: true },
          { text: "Kümeleme (clustering) görevi", isCorrect: false },
          { text: "Boyut indirgeme", isCorrect: false },
        ],
      },
      {
        text: "Autoencoder'ın temel yapısı nasıldır?",
        explanation: "Autoencoder, encoder (girdiyi sıkıştırır) ve decoder (gizli temsili yeniden açar) bölümlerinden oluşur. Amaç, girdiyi gizli uzayda temsil etmeyi öğrenmektir.",
        difficulty: "intermediate",
        options: [
          { text: "Sadece encoder bölümünden oluşur", isCorrect: false },
          { text: "Encoder-bottleneck-decoder yapısıyla girdiyi yeniden üretmeyi öğrenir", isCorrect: true },
          { text: "İki ayrı ağın rekabeti üzerine kuruludur", isCorrect: false },
          { text: "Sadece sınıflandırma için kullanılır", isCorrect: false },
        ],
      },
      {
        text: "Weight initialization neden kritiktir?",
        explanation: "Kötü initialization (tümü sıfır veya çok büyük), simetrik gradyanlar veya exploding/vanishing gradient sorununa yol açar. Xavier/He init yaygın çözümlerdir.",
        difficulty: "expert",
        options: [
          { text: "Ağın kaç katman olacağını belirler", isCorrect: false },
          { text: "Gradient akışını etkiler; yanlış init eğitimi bozar", isCorrect: true },
          { text: "Sadece son katman için önemlidir", isCorrect: false },
          { text: "Batch boyutunu etkiler", isCorrect: false },
        ],
      },
      {
        text: "Softmax fonksiyonu ne işe yarar?",
        explanation: "Softmax, çok sınıflı sınıflandırmada son katmandaki ham skorları (logit) toplamı 1 olan olasılık dağılımına dönüştürür.",
        difficulty: "beginner",
        options: [
          { text: "İkili sınıflandırma için kullanılır", isCorrect: false },
          { text: "Logitleri toplamı 1 olan olasılık dağılımına çevirir", isCorrect: true },
          { text: "Negatif değerleri kırpar", isCorrect: false },
          { text: "Gradient'i normalize eder", isCorrect: false },
        ],
      },
      {
        text: "Knowledge distillation nedir?",
        explanation: "Knowledge distillation, büyük bir 'teacher' modelin bilgisini küçük bir 'student' modele aktarma tekniğidir. Student, teacher'ın soft prediction'larından öğrenir.",
        difficulty: "expert",
        options: [
          { text: "Veriyi damıtarak özetlemek", isCorrect: false },
          { text: "Büyük modelin soft prediction'larını kullanarak küçük model eğitmek", isCorrect: true },
          { text: "Model katmanlarını birleştirmek", isCorrect: false },
          { text: "Eğitim verisini filtrelemek", isCorrect: false },
        ],
      },
      {
        text: "Batch size'ın eğitime etkisi nedir?",
        explanation: "Küçük batch size daha gürültülü ama genelleyici gradient verir; büyük batch daha stabil ama bazen keskin minimumlara takılabilir. Bellek ve hız dengesini etkiler.",
        difficulty: "intermediate",
        options: [
          { text: "Batch size yalnızca hızı etkiler, doğruluğu etkilemez", isCorrect: false },
          { text: "Gradient gürültüsünü, genellemeyi ve eğitim hızını etkiler", isCorrect: true },
          { text: "Küçük batch her zaman daha kötü sonuç verir", isCorrect: false },
          { text: "Batch size model mimarisini değiştirir", isCorrect: false },
        ],
      },
    ],
  },
  {
    name: "MLOps",
    slug: "mlops",
    description: "Makine öğrenmesi sistemleri operasyonu ve dağıtımı",
    questions: [
      {
        text: "MLOps'ta 'model drift' ne anlama gelir?",
        explanation: "Model drift (data drift veya concept drift), production'daki gerçek veri dağılımının eğitim verisinden uzaklaşmasıyla modelin performansının düşmesidir.",
        difficulty: "intermediate",
        options: [
          { text: "Modelin eğitim sırasında kaybolması", isCorrect: false },
          { text: "Production'da veri dağılımı değişince model performansının düşmesi", isCorrect: true },
          { text: "Modelin belleği doldurması", isCorrect: false },
          { text: "Model dosyasının bozulması", isCorrect: false },
        ],
      },
      {
        text: "Feature store'un amacı nedir?",
        explanation: "Feature store, makine öğrenmesi feature'larını merkezi olarak depolayıp yönetir; eğitim ve serving arasında tutarlılık sağlar, yeniden kullanımı kolaylaştırır.",
        difficulty: "intermediate",
        options: [
          { text: "Ham veriyi depolamak", isCorrect: false },
          { text: "Feature'ları merkezi yönetmek, eğitim-serving tutarlılığını sağlamak", isCorrect: true },
          { text: "Model ağırlıklarını kaydetmek", isCorrect: false },
          { text: "Sadece eksik veri doldurmak", isCorrect: false },
        ],
      },
      {
        text: "A/B testing ML bağlamında ne için kullanılır?",
        explanation: "ML'de A/B testing, yeni modelin (B) mevcut modele (A) karşı production'da gerçek kullanıcılar üzerinde istatistiksel olarak karşılaştırılmasını sağlar.",
        difficulty: "intermediate",
        options: [
          { text: "Model mimarisini seçmek için", isCorrect: false },
          { text: "Yeni modeli production'da gerçek trafikle mevcut modelle karşılaştırmak için", isCorrect: true },
          { text: "Veri temizliği yapmak için", isCorrect: false },
          { text: "Eğitim süresini ölçmek için", isCorrect: false },
        ],
      },
      {
        text: "CI/CD pipeline'ı ML projelerine nasıl uygulanır?",
        explanation: "ML CI/CD'de kod testlerine ek olarak veri validasyonu, model eğitimi, metrik eşik kontrolü ve model deployment adımları otomatize edilir.",
        difficulty: "expert",
        options: [
          { text: "Sadece kod testleri çalıştırılır", isCorrect: false },
          { text: "Veri validasyonu, model eğitimi ve metrik eşik kontrolü de otomatize edilir", isCorrect: true },
          { text: "ML projeleri CI/CD gerektirmez", isCorrect: false },
          { text: "Sadece deployment aşaması otomatize edilir", isCorrect: false },
        ],
      },
      {
        text: "Model monitoring'de hangi metrikler takip edilir?",
        explanation: "Model monitoring'de prediction distribution, data drift, model performance (accuracy, latency), sistem metrikleri (CPU, bellek) ve iş metrikleri izlenir.",
        difficulty: "intermediate",
        options: [
          { text: "Sadece kayıp (loss) değeri", isCorrect: false },
          { text: "Prediction dağılımı, data drift, performance ve sistem metrikleri", isCorrect: true },
          { text: "Sadece API yanıt süresi", isCorrect: false },
          { text: "Yalnızca eğitim süresi", isCorrect: false },
        ],
      },
      {
        text: "Canary deployment stratejisi nedir?",
        explanation: "Canary deployment, yeni modeli önce küçük bir kullanıcı yüzdesine açarak riski yönetir. Sorun yoksa trafik kademeli artırılır; sorun olursa hızlıca geri alınır.",
        difficulty: "expert",
        options: [
          { text: "Tüm kullanıcılara aynı anda yeni model sunmak", isCorrect: false },
          { text: "Yeni modeli önce küçük kullanıcı yüzdesine açarak kademeli geçiş yapmak", isCorrect: true },
          { text: "Modeli sadece test ortamında çalıştırmak", isCorrect: false },
          { text: "İki modeli paralel çalıştırıp çıktıları karşılaştırmak", isCorrect: false },
        ],
      },
      {
        text: "MLflow'un temel işlevi nedir?",
        explanation: "MLflow, deney takibi (experiment tracking), model kayıt defteri (model registry) ve model deployment araçları sunan açık kaynaklı bir MLOps platformudur.",
        difficulty: "beginner",
        options: [
          { text: "Veri toplama aracı", isCorrect: false },
          { text: "Deney takibi, model kayıt ve deployment yönetimi sağlayan MLOps platformu", isCorrect: true },
          { text: "Derin öğrenme framework'ü", isCorrect: false },
          { text: "Veri etiketleme aracı", isCorrect: false },
        ],
      },
      {
        text: "Data lineage (veri soyu) neden önemlidir?",
        explanation: "Data lineage, verinin nereden geldiğini, hangi dönüşümlerden geçtiğini ve hangi modellerde kullanıldığını izler. Hata ayıklama, uyumluluk ve yeniden üretilebilirlik için kritiktir.",
        difficulty: "expert",
        options: [
          { text: "Verinin boyutunu takip etmek için", isCorrect: false },
          { text: "Veri dönüşüm sürecini izleyerek reproducibility ve hata ayıklamayı sağlamak için", isCorrect: true },
          { text: "Veri şifrelemek için", isCorrect: false },
          { text: "Model boyutunu küçültmek için", isCorrect: false },
        ],
      },
      {
        text: "Shadow mode deployment nedir?",
        explanation: "Shadow mode'da yeni model production trafiğini gerçek modelle birlikte alır ancak çıktıları kullanıcılara verilmez. Karşılaştırma için güvenli bir ortam sağlar.",
        difficulty: "expert",
        options: [
          { text: "Modeli gizli tutmak", isCorrect: false },
          { text: "Yeni modeli gerçek trafikle test etmek ama çıktıları kullanıcılara sunmamak", isCorrect: true },
          { text: "Modeli kapalı ortamda eğitmek", isCorrect: false },
          { text: "Eski modeli devre dışı bırakmak", isCorrect: false },
        ],
      },
      {
        text: "Model versioning neden gereklidir?",
        explanation: "Model versioning, farklı model sürümlerini takip ederek rollback imkanı sağlar, A/B test yönetimini kolaylaştırır ve audit/compliance gereksinimlerini karşılar.",
        difficulty: "beginner",
        options: [
          { text: "Disk alanı yönetimi için", isCorrect: false },
          { text: "Rollback, A/B test ve audit için farklı model sürümlerini yönetmek", isCorrect: true },
          { text: "Modeli daha hızlı yapmak için", isCorrect: false },
          { text: "Eğitim verisini sıkıştırmak için", isCorrect: false },
        ],
      },
    ],
  },
];
