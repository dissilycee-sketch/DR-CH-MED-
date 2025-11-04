/* app.js */
(() => {
  // ----- بنوك الأسئلة: 30 سؤال لكل مادة (Arabic) -----
  const mathQuestions = [
    { topic:'الأعداد النسبية', type:'mcq', text:'التمرين 1: ما ناتج 3/4 + 5/6 ؟', options:['19/12','29/24','11/12','15/24'], answer:0, explanation:'تحويل لكسرين إلى مقام مشترك 12 => 9/12+10/12=19/12.'},
    { topic:'الأعداد النسبية', type:'short', text:'التمرين 2: اوجد ناتج 7/8 - 1/4.', answer:'5/8', explanation:'1/4 = 2/8 => 7/8-2/8=5/8.'},
    { topic:'المعادلات', type:'short', text:'التمرين 3: حل 3x + 7 = 22.', answer:'5', explanation:'3x=15 => x=5.'},
    { topic:'الهندسة', type:'mcq', text:'التمرين 4: محيط مثلث أضلاعه 3،4،5 = ؟', options:['12','15','10','9'], answer:0, explanation:'3+4+5=12.'},
    { topic:'الهندسة', type:'short', text:'التمرين 5: إذا كان مربع طول ضلعه 9 سم، فما مساحته؟', answer:'81', explanation:'9×9=81.'},
    { topic:'النسب المئوية', type:'mcq', text:'التمرين 6: ما 20% من 150؟', options:['30','15','300','25'], answer:0, explanation:'0.2×150=30.'},
    { topic:'التناسب', type:'mcq', text:'التمرين 7: 4 تفاحات = 12 دج، 10 تفاحات = ؟', options:['30','28','32','24'], answer:0, explanation:'سعر التفاحة=3 => 10×3=30.'},
    { topic:'الدوال', type:'short', text:'التمرين 8: عرف الدالة الخطية.', answer:'دالة على شكل y = ax + b', explanation:'دالة خطية حيث a و b ثوابت.'},
    { topic:'المعادلات', type:'mcq', text:'التمرين 9: حل 5x -10 = 0 => x = ?', options:['2','-2','10','0'], answer:0, explanation:'5x=10 => x=2.'},
    { topic:'الأعداد', type:'short', text:'التمرين 10: 0.75 يساوي كسرًا؟', answer:'3/4', explanation:'0.75 = 75/100 = 3/4.'},
    { topic:'التحليل', type:'mcq', text:'التمرين 11: 2^3 × 2^2 = ?', options:['32','8','16','4'], answer:0, explanation:'2^3×2^2=2^5=32.'},
    { topic:'الكسور', type:'short', text:'التمرين 12: 0.125 على شكل كسر؟', answer:'1/8', explanation:'0.125 = 125/1000 = 1/8.'},
    { topic:'الهندسة', type:'mcq', text:'التمرين 13: نصف قطر دائرة 7 سم => قطرها = ؟', options:['14','7','21','49'], answer:0, explanation:'القطر = 2×7 = 14.'},
    { topic:'المعادلات', type:'short', text:'التمرين 14: حل 4(x - 1) = 2x + 6.', answer:'5', explanation:'4x-4=2x+6 =>2x=10 =>x=5.'},
    { topic:'الأعداد', type:'mcq', text:'التمرين 15: 0.75 يساوي؟', options:['3/4','7/5','75/1000','1/4'], answer:0, explanation:'0.75 = 3/4.'},
    { topic:'الضرب', type:'short', text:'التمرين 16: 5×(-3) = ؟', answer:'-15', explanation:'5×-3 = -15.'},
    { topic:'الوحدات', type:'mcq', text:'التمرين 17: 1 كم = ؟', options:['1000 م','100 م','10 م','10000 م'], answer:0, explanation:'1 كم = 1000 م.'},
    { topic:'الجبر', type:'short', text:'التمرين 18: بسط (x+2)(x-3).', answer:'x^2 - x - 6', explanation:'x^2 -3x +2x -6 = x^2 - x -6.'},
    { topic:'المتتاليات', type:'mcq', text:'التمرين 19: متتالية حسابية تبدأ ب2 وتزداد ب3 = ?', options:['2,5,8','2,4,8','3,6,9','2,2,2'], answer:0, explanation:'2,5,8...'},
    { topic:'التقريب', type:'short', text:'التمرين 20: قرب 4.678 إلى منزلتين عشريتين.', answer:'4.68', explanation:'المنزلتان: الرقم الثالث 8 يزيد الثانية => 4.68.'},
    { topic:'المعادلات', type:'mcq', text:'التمرين 21: 6 = 2x + 4 => x = ?', options:['1','2','3','-1'], answer:0, explanation:'2x=2 => x=1.'},
    { topic:'الهندسة', type:'short', text:'التمرين 22: مساحة مثلث قاعدته10 وارتفاعه6 = ؟', answer:'30', explanation:'0.5×10×6=30.'},
    { topic:'الأوليات', type:'mcq', text:'التمرين 23: أي الأعداد أولي؟', options:['15','17','21','27'], answer:1, explanation:'17 عدد أولي.'},
    { topic:'الإحصاء', type:'short', text:'التمرين 24: متوسط 10،12،14 = ؟', answer:'12', explanation:'(10+12+14)/3=12.'},
    { topic:'النسب', type:'mcq', text:'التمرين 25: نسبة 3 إلى 5 = ?', options:['3/5','5/3','8','15'], answer:0, explanation:'3/5.'},
    { topic:'التبسيط', type:'short', text:'التمرين 26: اختصر 18/24.', answer:'3/4', explanation:'قسمة على 6 => 3/4.'},
    { topic:'التعويض', type:'mcq', text:'التمرين 27: إذا x=2,y=3 فـ2x+3y = ؟', options:['13','12','10','11'], answer:0, explanation:'2×2+3×3=4+9=13.'},
    { topic:'الهندسة', type:'short', text:'التمرين 28: مستطيل مساحته24 وطول أحد أضلاعه6 => العرض؟', answer:'4', explanation:'24/6=4.'},
    { topic:'الأسس', type:'mcq', text:'التمرين 29: 10^2 = ?', options:['100','10','20','1000'], answer:0, explanation:'100.'},
    { topic:'المراجعة', type:'short', text:'التمرين 30: صف خطوات حل معادلة من الدرجة الأولى.', answer:'عزل المتغير، تبسيط، قسمة على المعامل', explanation:'مثال: 3x+2=11 => 3x=9 => x=3.'}
  ];

  const physQuestions = [
    { topic:'الكهرباء', type:'mcq', text:'التمرين 1: ما وحدة التيار الكهربائي؟', options:['فولت (V)','أمبير (A)','أوم (Ω)','واط (W)'], answer:1, explanation:'الأمبير هو وحدة التيار.'},
    { topic:'الكهرباء', type:'short', text:'التمرين 2: اكتب قانون أوم.', answer:'V=IR', explanation:'فرق الجهد = التيار × المقاومة.'},
    { topic:'الكاء', type:'mcq', text:'التمرين 3: إذا V=12 وR=4 فما I؟', options:['3 A','0.33 A','16 A','48 A'], answer:0, explanation:'I = V/R = 12/4 = 3 A.'},
    { topic:'الطاقة', type:'short', text:'التمرين 4: عرف الطاقة الحركية.', answer:'Ek = 1/2 m v^2', explanation:'طاقة الجسم بسبب حركته.'},
    { topic:'الطاقة', type:'mcq', text:'التمرين 5: وحدة الطاقة هي؟', options:['جول (J)','نيوتن (N)','متر (m)','واط (W)'], answer:0, explanation:'الجول وحدة الطاقة.'},
    { topic:'الحرارة', type:'tf', text:'التمرين 6: الحرارة تنتقل من الساخن إلى البارد. (صح/خطأ)', answer:true, explanation:'نعم — تنتقل الحرارة من أعلى إلى أدنى درجة حرارة.'},
    { topic:'الضوء', type:'mcq', text:'التمرين 7: الضوء المرئي يجاور؟', options:['أشعة إكس','موجات راديوية','أشعة تحت الحمراء','أشعة جاما'], answer:2, explanation:'المرئي قرب تحت الحمراء وفوق البنفسجية.'},
    { topic:'الحركة', type:'short', text:'التمرين 8: السرعة المتوسطة = ؟', answer:'المسافة/الزمن', explanation:'v = d / t.'},
    { topic:'القوى', type:'mcq', text:'التمرين 9: القوة التي تقاوم الحركة هي؟', options:['قوة الجذب','قوة الاحتكاك','قوة الدفع','قوة الطرد'], answer:1, explanation:'الاحتكاك يقاوم الحركة.'},
    { topic:'الضغط', type:'short', text:'التمرين 10: عرف الضغط.', answer:'P = F / A', explanation:'الضغط = القوة مقسومة على المساحة.'},
    { topic:'دوائر', type:'mcq', text:'التمرين 11: في دائرة سریالیة، التيار؟', options:['مختلف في كل مقاومة','متساوٍ في كل المقاومات','غير موجود','يتجه عكس التيار'], answer:1, explanation:'التيار متساوٍ في كل الأجزاء.'},
    { topic:'الموجات', type:'short', text:'التمرين 12: فرق الموجة الطولية عن العرضية؟', answer:'الطولية اهتزاز في اتجاه الانتشار، العرضية عمودي', explanation:'مثال: الصوت طولية، الضوء عرضية.'},
    { topic:'الطاقة', type:'mcq', text:'التمرين 13: تتحول طاقة الوضع إلى طاقة حركية عند؟', options:['سقوط جسم','ثبات جسم','رفع جسم','تجميد ماء'], answer:0, explanation:'أثناء السقوط تقل طاقة الوضع وتزداد الحركية.'},
    { topic:'دوائر', type:'short', text:'التمرين 14: تأثير مقاومة أقل في الدائرة؟', answer:'زيادة التيار', explanation:'قانون أوم.'},
    { topic:'قصور', type:'mcq', text:'التمرين 15: القصور الذاتي يتعلق بـ؟', options:['الكتلة','الوزن','الحجم','السرعة'], answer:0, explanation:'الكتلة تحدد القصور الذاتي.'},
    { topic:'الضغط', type:'short', text:'التمرين 16: إن زادت القوة وثبتت المساحة؟', answer:'يزداد الضغط', explanation:'P=F/A.'},
    { topic:'حالات المادة', type:'mcq', text:'التمرين 17: حالة ذات شكل وحجم ثابت؟', options:['غاز','سائل','صلب','بلازما'], answer:2, explanation:'الصلب.'},
    { topic:'الحرارة', type:'short', text:'التمرين 18: عرف التوصيل الحراري.', answer:'انتقال الحرارة عبر ملامسة الجسيمات', explanation:'يحدث في المواد الصلبة عادة.'},
    { topic:'القدرة', type:'mcq', text:'التمرين 19: وحدة القدرة؟', options:['جول','واط','نيوتن','أوم'], answer:1, explanation:'واط = جول/ثانية.'},
    { topic:'الصوت', type:'short', text:'التمرين 20: ما الذي يؤثر في سرعة الصوت؟', answer:'درجة الحرارة والكثافة', explanation:'العوامل الأساسية.'},
    { topic:'دوائر', type:'mcq', text:'التمرين 21: مقاومة مكافئة لمقاومتين متوازيتين؟', options:['R1+R2','(R1*R2)/(R1+R2)','R1-R2','R1/R2'], answer:1, explanation:'قانون المقاومات المتوازية.'},
    { topic:'الطاقة', type:'short', text:'التمرين 22: تحويل في مولد كهربائي؟', answer:'طاقة حركية => كهربائية عبر المجال المغناطيسي', explanation:'مبدأ المولد.'},
    { topic:'المغناطيسية', type:'mcq', text:'التمرين 23: أقطاب المغناطيس؟', options:['شمالي وجنوبي','شرق وغرب','علوي وسفلي','داخلي وخارجي'], answer:0, explanation:'شمالي/جنوبي.'},
    { topic:'حفظ الطاقة', type:'tf', text:'التمرين 24: الطاقة لا تفنى ولا تُستحدث. (صح/خطأ)', answer:true, explanation:'قانون حفظ الطاقة.'},
    { topic:'الشغل', type:'short', text:'التمرين 25: عرف الشغل (الفيزيائي).', answer:'W = F × d (مركبة القوة في اتجاه الإزاحة)', explanation:'تعريف الشغل.'},
    { topic:'الموجات', type:'mcq', text:'التمرين 26: طول موجة أقصر => تردد ؟', options:['أكبر','أصغر','ثابت','لا علاقة'], answer:0, explanation:'تردد أكبر (v = λ f).'},
    { topic:'الحرارة', type:'short', text:'التمرين 27: مثال على موصل حراري جيد.', answer:'النحاس', explanation:'المعادن موصلات جيدة.'},
    { topic:'مصادر الطاقة', type:'mcq', text:'التمرين 28: أي مصدر طاقة متجدد؟', options:['الفحم','النفط','الرياح','الغاز'], answer:2, explanation:'الرياح متجددة.'},
    { topic:'الشغل', type:'short', text:'التمرين 29: صيغة الشغل للقوة الزاوية؟', answer:'W = F × d × cosθ', explanation:'استخدام مركبة القوة.'},
    { topic:'مراجعة', type:'short', text:'التمرين 30: ثلاث وحدات وفيما تقيس؟', answer:'متر=طول،كغ=كتلة،ثانية=زمن', explanation:'أمثلة.'}
  ];

  const sciQuestions = [
    { topic:'النبات', type:'mcq', text:'التمرين 1: أي جزء يمتص الماء والمعادن؟', options:['الساق','الأوراق','الجذور','الأزهار'], answer:2, explanation:'الجذور تمتص الماء والملح المعدني.'},
    { topic:'الجهاز', type:'short', text:'التمرين 2: وظيفة الجهاز التنفسي؟', answer:'تبادل الغازات (أكسجين/ثاني أكسيد الكربون)', explanation:'وظيفة رئيسية.'},
    { topic:'الخلايا', type:'mcq', text:'التمرين 3: أين تُصنع البروتينات؟', options:['النواة','الريبوسومات','الميتوكوندريا','الغشاء'], answer:1, explanation:'الريبوسومات تصنع البروتين.'},
    { topic:'التغذية', type:'short', text:'التمرين 4: علاقة المنتج والمستهلك في السلسلة الغذائية.', answer:'المنتجون يحولون الطاقة الشمسية إلى طاقة كيماوية والمستهلكون يتغذون عليهم', explanation:'سلسلة طاقة.'},
    { topic:'التكاثر', type:'mcq', text:'التمرين 5: التكاثر الجنسي يحتاج إلى؟', options:['خلايا جنسية','ماء فقط','ضوء','هواء'], answer:0, explanation:'خلايا تناسلية.'},
    { topic:'البيئة', type:'tf', text:'التمرين 6: الاحتباس الحراري يزيد من متوسط حرارة الأرض. (صح/خطأ)', answer:true, explanation:'زيادة غازات الدفيئة تؤدي لذلك.'},
    { topic:'الدورة', type:'mcq', text:'التمرين 7: أي جهاز ينقل الأكسجين؟', options:['الجهاز الهضمي','الجهاز الدوري','الجهاز العصبي','الجهاز العظمي'], answer:1, explanation:'الدم ينقل الأكسجين.'},
    { topic:'الخلايا', type:'short', text:'التمرين 8: اختلاف الخلية النباتية عن الحيوانية؟', answer:'النباتية لها جدار خلوي وكلوروبلاست', explanation:'فروق أساسية.'},
    { topic:'الجهاز', type:'mcq', text:'التمرين 9: العضو الرئيسي في التنفس؟', options:['القلب','المعدة','الرئتان','الكلى'], answer:2, explanation:'الرئتان.'},
    { topic:'التغذية', type:'short', text:'التمرين 10: مثال على غذاء غني بالبروتين.', answer:'اللحم أو العدس', explanation:'مصادر بروتين.'},
    { topic:'التكاثر', type:'mcq', text:'التمرين 11: خاصية التكاثر اللاجنسي؟', options:['يتطلب خليتين','ينتج نسخًا متطابقة','يتطلب تلقيح','يقلل الأفراد'], answer:1, explanation:'ينتج نسخاً متطابقة.'},
    { topic:'المناعة', type:'short', text:'التمرين 12: وظيفة الخلايا البيضاء؟', answer:'الدفاع عن الجسم ضد العدوى', explanation:'تحارب الميكروبات.'},
    { topic:'البيئة', type:'mcq', text:'التمرين 13: إعادة التدوير تساعد في؟', options:['زيادة النفايات','تقليل استنزاف الموارد','تلوث الماء','زيادة الإنتاج'], answer:1, explanation:'تحفظ الموارد.'},
    { topic:'الوراثة', type:'short', text:'التمرين 14: عرف الجين.', answer:'وحدة وراثية في الحمض النووي تحدد صفة', explanation:'يحمل المعلومات الوراثية.'},
    { topic:'الإنسولين', type:'mcq', text:'التمرين 15: أي عضو يفرز الأنسولين؟', options:['الكبد','البنكرياس','الكلى','القلب'], answer:1, explanation:'البنكرياس.'},
    { topic:'النبات', type:'short', text:'التمرين 16: لماذا تفتح الثغور؟', answer:'لتبادل الغازات والنتح', explanation:'تمكين التبادل الغازي.'},
    { topic:'البكتيريا', type:'mcq', text:'التمرين 17: البكتيريا مفيدة لأنها؟', options:['تنتج الأكسجين','تساعد في الهضم','تسبب كل الأمراض','تمنع النباتات'], answer:1, explanation:'بعضها يساعد في الهضم.'},
    { topic:'البيئة', type:'short', text:'التمرين 18: عرف النظام البيئي.', answer:'تجمع الكائنات الحية وبيئتها التي تتفاعل', explanation:'علاقات تبادلية.'},
    { topic:'فيتامين', type:'mcq', text:'التمرين 19: مصدر جيد لفيتامين C؟', options:['البرتقال','الخبز','الزيت','اللحم'], answer:0, explanation:'البرتقال غني بفيتامين C.'},
    { topic:'الكلى', type:'short', text:'التمرين 20: وظيفة الكلى؟', answer:'تنقية الدم وإخراج الفضلات', explanation:'تكوين البول وتنقية الدم.'},
    { topic:'النبات', type:'mcq', text:'التمرين 21: حركة النبات نحو الضوء تسمى؟', options:['التجذير','الانتحاء الضوئي','التبرعم','النتح'], answer:1, explanation:'الانتحاء الضوئي.'},
    { topic:'التكاثر', type:'tf', text:'التمرين 22: البويضات أكبر من الحيوانات المنوية. (صح/خطأ)', answer:true, explanation:'البويضات أكبر عادة.'},
    { topic:'الميتوكوندريا', type:'short', text:'التمرين 23: دور الميتوكوندريا؟', answer:'مصنع الطاقة للخلية (إنتاج ATP)', explanation:'خلايا الطاقة.'},
    { topic:'الكلوروفيل', type:'mcq', text:'التمرين 24: أي مما ضروري للبناء الضوئي؟', options:['الكلوروفيل','الجلد','المرارة','الأنبوب الهضمي'], answer:0, explanation:'الكلوروفيل يمتص الضوء.'},
    { topic:'البيئة', type:'short', text:'التمرين 25: اذكر إجراء للحد من التلوث.', answer:'إعادة التدوير/تقليل البلاستيك', explanation:'خطوات عملية.'},
    { topic:'الوراثة', type:'mcq', text:'التمرين 26: الوراثة تنتقل عبر؟', options:['البروتينات','الحمض النووي','الفيتامينات','المعادن'], answer:1, explanation:'الحمض النووي.'},
    { topic:'دورة الحياة', type:'short', text:'التمرين 27: مراحل دورة حياة نبات مزهر.', answer:'بذرة → نبات شاب → ازدهار → ثمار → بذور', explanation:'مراحل رئيسية.'},
    { topic:'النبات', type:'short', text:'التمرين 28: طرق نقل الماء في النبات.', answer:'النتح، الخشب، اللحاء', explanation:'آليات نقل مختلفة.'},
    { topic:'التنظيم', type:'mcq', text:'التمرين 29: أي جهاز يساعد في تنظيم درجة الحرارة؟', options:['العصبي','الدوري','الهيكلي','الهضمي'], answer:1, explanation:'الدوران يساهم في التنظيم الحراري.'},
    { topic:'التنوع', type:'short', text:'التمرين 30: أهمية التنوع البيولوجي؟', answer:'يحافظ على استقرار الأنظمة ويزود موارد', explanation:'تعزيز resilience.'}
  ];

  // ----- DOM elements -----
  const btnMath = document.getElementById('btnMath');
  const btnPhys = document.getElementById('btnPhys');
  const btnSci = document.getElementById('btnSci');
  const welcomeCard = document.getElementById('welcomeCard');
  const quizCard = document.getElementById('quizCard');
  const resultCard = document.getElementById('resultCard');

  const firstNameInput = document.getElementById('firstName');
  const lastNameInput = document.getElementById('lastName');
  const studentDisplay = document.getElementById('studentDisplay');
  const subjectDisplay = document.getElementById('subjectDisplay');

  const qCurrent = document.getElementById('qCurrent');
  const qTotal = document.getElementById('qTotal');
  const progressFill = document.getElementById('progressFill');

  const questionArea = document.getElementById('questionArea');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const finishBtn = document.getElementById('finishBtn');

  const scorePct = document.getElementById('scorePct');
  const starsEl = document.getElementById('stars');
  const adviceEl = document.getElementById('advice');
  const studentFinal = document.getElementById('studentFinal');
  const detailsArea = document.getElementById('detailsArea');
  const retryBtn = document.getElementById('retryBtn');
  const homeBtn = document.getElementById('homeBtn');

  // ----- state -----
  let state = {
    student: { first:'', last:''},
    subject: null,
    questions: [],
    index: 0,
    answers: []
  };

  // ----- bind subject buttons -----
  btnMath.addEventListener('click', ()=> startSubject('الرياضيات', mathQuestions));
  btnPhys.addEventListener('click', ()=> startSubject('الفيزياء', physQuestions));
  btnSci.addEventListener('click', ()=> startSubject('العلوم', sciQuestions));

  function startSubject(name, qBank){
    const fn = firstNameInput.value.trim();
    const ln = lastNameInput.value.trim();
    if(!fn || !ln){ alert('يرجى إدخال الاسم واللقب أولاً'); return; }
    state.student.first = fn; state.student.last = ln;
    state.subject = name;
    state.questions = shuffle(qBank.slice()).slice(0, 30);
    state.index = 0;
    state.answers = Array(state.questions.length).fill(null);
    studentDisplay.textContent = `${ln} ${fn}`;
    subjectDisplay.textContent = name;
    qTotal.textContent = state.questions.length;
    updateProgress();
    showQuestion(true);
    welcomeCard.style.display = 'none';
    resultCard.style.display = 'none';
    quizCard.style.display = 'block';
    finishBtn.style.display = 'none';
  }

  function showQuestion(firstLoad = false){
    const q = state.questions[state.index];
    qCurrent.textContent = state.index + 1;
    progressFill.style.width = `${Math.round(((state.index)/state.questions.length) * 100)}%`;

    questionArea.innerHTML = '';
    const qcard = document.createElement('div'); qcard.className = 'q-card';
    qcard.classList.add('enter');
    setTimeout(()=>{ qcard.classList.remove('enter'); qcard.classList.add('show'); }, 20);

    const heading = document.createElement('div'); heading.className='q-heading'; heading.textContent = `التمرين ${state.index+1} — (${q.topic})`;
    const qtext = document.createElement('div'); qtext.className='q-text'; qtext.innerHTML = q.text;
    qcard.appendChild(heading); qcard.appendChild(qtext);

    if(q.type === 'mcq'){
      const opts = document.createElement('div'); opts.className='options';
      q.options.forEach((opt, i) => {
        const o = document.createElement('div'); o.className='opt'; o.innerHTML = `<span style="width:26px;display:inline-block;font-weight:800">${String.fromCharCode(65+i)})</span> ${opt}`;
        o.addEventListener('click', ()=> {
          if(state._locked) return;
          state._locked = true;
          // save answer
          state.answers[state.index] = i;
          // highlight selected
          Array.from(opts.children).forEach((c,ci)=>{ c.classList.remove('selected'); if(ci===i) c.classList.add('selected'); });
          // move next automatically after short delay
          setTimeout(()=>{ state._locked = false; goNext(); }, 700);
        });
        opts.appendChild(o);
      });
      if(state.answers[state.index] !== null){
        const sel = state.answers[state.index];
        setTimeout(()=>{ if(opts.children[sel]) opts.children[sel].classList.add('selected'); }, 30);
      }
      qcard.appendChild(opts);

    } else if(q.type === 'tf'){
      const opts = document.createElement('div'); opts.className='options';
      ['صح','خطأ'].forEach((t, i) => {
        const o = document.createElement('div'); o.className='opt'; o.textContent = t;
        o.addEventListener('click', ()=> {
          if(state._locked) return;
          state._locked = true;
          state.answers[state.index] = (i === 0);
          Array.from(opts.children).forEach((c,ci)=>{ c.classList.remove('selected'); if(ci===i) c.classList.add('selected'); });
          setTimeout(()=>{ state._locked = false; goNext(); }, 700);
        });
        opts.appendChild(o);
      });
      if(state.answers[state.index] !== null){
        const sel = state.answers[state.index] ? 0 : 1;
        setTimeout(()=>{ if(opts.children[sel]) opts.children[sel].classList.add('selected'); }, 30);
      }
      qcard.appendChild(opts);

    } else {
      const input = document.createElement('input'); input.type='text'; input.placeholder='اكتب إجابتك هنا'; input.style.width='100%'; input.style.padding='10px'; input.style.borderRadius='8px';
      input.value = state.answers[state.index] || '';
      input.addEventListener('input', ()=> { state.answers[state.index] = input.value; });
      qcard.appendChild(input);
    }

    const expl = document.createElement('div'); expl.className='explanation'; expl.style.display='none'; expl.textContent = q.explanation || '';
    qcard.appendChild(expl);

    questionArea.appendChild(qcard);

    prevBtn.disabled = (state.index === 0);
    nextBtn.style.display = (state.index < state.questions.length -1) ? 'inline-block' : 'none';
    finishBtn.style.display = (state.index === state.questions.length -1) ? 'inline-block' : 'none';
  }

  function goNext(){
    if(state.index < state.questions.length -1){
      state.index++;
      showQuestion();
      updateProgress();
    } else {
      finalize();
    }
  }

  function goPrev(){
    if(state.index > 0){
      state.index--;
      showQuestion();
      updateProgress();
    }
  }

  prevBtn.addEventListener('click', ()=> { goPrev(); });
  nextBtn.addEventListener('click', ()=> { goNext(); });
  finishBtn.addEventListener('click', finalize);

  function finalize(){
    let correct = 0;
    const details = [];
    state.questions.forEach((q,i)=>{
      const user = state.answers[i];
      let ok = false;
      if(q.type === 'mcq') ok = (user === q.answer);
      else if(q.type === 'tf') ok = (user === q.answer);
      else {
        if(!user) ok = false;
        else {
          const a = String(user).trim().toLowerCase();
          const tgt = String(q.answer || '').trim().toLowerCase();
          ok = tgt.length>0 ? a.includes(tgt) : false;
        }
      }
      if(ok) correct++;
      details.push({ q:q.text, ok, answer:q.answer, user, explanation:q.explanation || '' });
    });

    const pct = Math.round((correct / state.questions.length) * 100);
    showResults(pct, correct, state.questions.length, details);
    saveAttempt({ student: state.student, subject: state.subject, score:pct, correct, total: state.questions.length, time: Date.now() });
  }

  function showResults(pct, correct, total, details){
    quizCard.style.display = 'none';
    resultCard.style.display = 'block';
    scorePct.textContent = pct + '%';
    const stars = Math.ceil((pct/100) * 5);
    starsEl.innerHTML = '';
    for(let i=1;i<=5;i++){
      const s = document.createElement('span'); s.className='star' + (i<=stars ? ' filled' : ''); s.textContent = '★'; starsEl.appendChild(s);
    }
    let msg = '';
    if(pct >= 85) msg = 'ممتاز! مستوى قوي — استمر بالمراجعة لتعزيز المفاهيم.';
    else if(pct >= 65) msg = 'جيد جدًا — لديك قاعدة صلبة، ركّز على النقاط الضعيفة.';
    else if(pct >= 45) msg = 'متوسّط — راجع المفاهيم الأساسية وحل تمارين إضافية.';
    else msg = 'تحتاج للتحسين — اعد دراسة الدروس الأساسية واطلب مساعدة المعلم عند الحاجة.';
    adviceEl.textContent = msg;
    studentFinal.textContent = `${state.student.last} ${state.student.first} — المادة: ${state.subject}`;

    detailsArea.innerHTML = '';
    details.forEach((d, idx) => {
      const div = document.createElement('div'); div.className = 'item';
      const ansText = (typeof d.user === 'number') ? (Array.isArray(state.questions[idx].options) ? state.questions[idx].options[d.user] : String(d.user)) : (d.user || '—');
      const correctText = state.questions[idx].type === 'short' ? state.questions[idx].answer : (Array.isArray(state.questions[idx].options) ? state.questions[idx].options[state.questions[idx].answer] : state.questions[idx].answer);
      div.innerHTML = `<div><strong>السؤال ${idx+1}:</strong> ${d.q}</div>
                       <div>الإجابة التي اخترتها: <strong>${escapeHtml(ansText)}</strong></div>
                       <div>الإجابة الصحيحة: <strong>${escapeHtml(correctText)}</strong></div>
                       <div>الحالة: ${d.ok ? '<span style="color:green">صحيح</span>' : '<span style="color:red">خاطئ</span>'}</div>
                       <div class="explain">الشرح: ${escapeHtml(d.explanation)}</div>`;
      detailsArea.appendChild(div);
    });
  }

  retryBtn.addEventListener('click', ()=> {
    state.index = 0;
    state.answers = Array(state.questions.length).fill(null);
    resultCard.style.display = 'none';
    quizCard.style.display = 'block';
    showQuestion();
    updateProgress();
  });
  homeBtn.addEventListener('click', ()=> {
    resultCard.style.display = 'none';
    quizCard.style.display = 'none';
    welcomeCard.style.display = 'block';
  });

  function updateProgress(){
    progressFill.style.width = `${Math.round(((state.index)/state.questions.length) * 100)}%`;
  }

  function saveAttempt(a){
    const key = 'attempts_3am_v1';
    const arr = JSON.parse(localStorage.getItem(key) || '[]');
    arr.unshift(a);
    localStorage.setItem(key, JSON.stringify(arr.slice(0,50)));
  }

  function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]] } return arr; }
  function escapeHtml(s){ if(s==null) return ''; return String(s).replace(/[&<>\"']/g, ch=>({ '&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;', "'":'&#39;' })[ch]); }

  document.getElementById('studentForm').addEventListener('submit', e => e.preventDefault());

  document.addEventListener('keydown', (e) => {
    if(quizCard.style.display === 'block'){
      if(e.key === 'ArrowRight') nextBtn.click();
      if(e.key === 'ArrowLeft') prevBtn.click();
    }
  });

})();
