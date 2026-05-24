const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playAudio(t) {
    const o = audioCtx.createOscillator(); const g = audioCtx.createGain(); o.connect(g); g.connect(audioCtx.destination);
    if (t === 'correct') { o.frequency.setValueAtTime(523, audioCtx.currentTime); o.frequency.setValueAtTime(659, audioCtx.currentTime + 0.08); g.gain.setValueAtTime(0.2, audioCtx.currentTime); o.start(); o.stop(audioCtx.currentTime + 0.2); }
    else if (t === 'wrong') { o.type = 'sawtooth'; o.frequency.setValueAtTime(130, audioCtx.currentTime); g.gain.setValueAtTime(0.2, audioCtx.currentTime); o.start(); o.stop(audioCtx.currentTime + 0.2); }
    else if (t === 'tick') { o.frequency.setValueAtTime(800, audioCtx.currentTime); g.gain.setValueAtTime(0.04, audioCtx.currentTime); o.start(); o.stop(audioCtx.currentTime + 0.03); }
}

const megaChallengePool = {
    dialect: [
        { q: "ما معنى كلمة (دُوزَانْ) بالأردني؟", opts: ["طبق حلويات", "ضبط نغمة الآلة 🎵", "ميزان الذهب", "طريق مختصر"], ans: 1 },
        { q: "ما معنى كلمة (بَزْزَافْ) باللهجة المغربية؟", opts: ["شخص ينام", "كثير جداً 🇲🇦", "قليل جداً", "نوع سمك"], ans: 1 },
        { q: "ما معنى كلمة (شِيخَاطَة)؟", opts: ["عود ثقاب الكبريت 🔥", "مقلمة مدرسية", "وعاء شاي", "أداة تنظيف"], ans: 0 },
        { q: "ما معنى كلمة (دِريشَة) بالخليجي؟", opts: ["سيارة دفع رباعي", "نافذة أو شباك 🪟", "ثوب العرس", "سجادة صلاة"], ans: 1 },
        { q: "ما معنى كلمة (عَمْشَا) بالعامية؟", opts: ["الأكل بسرعة", "ضعيفة البصر 👁️", "الملابس الثقيلة", "سيارة معطلة"], ans: 1 },
        { q: "ما معنى كلمة (طَشَّة)؟", opts: ["رحلة ترفيهية خفيفة 🚗", "صوت القلي", "شخص غاضب", "نوم عميق"], ans: 0 },
        { q: "ما معنى كلمة (مِدْرَقَة) بالتراث؟", opts: ["طاولة خشبية", "ثوب نسائي تقليدي 👗", "صندوق طحين", "أداة حفر"], ans: 1 },
        { q: "ما هو (السَّدَر) في مجالس الضيافة؟", opts: ["شجرة برية", "صينية تقديم المنسف 🍚", "مفتاح البوابة", "طاولة صغيرة"], ans: 1 },
        { q: "ما معنى كلمة (خَاشُوقَة)؟", opts: ["سلسلة مفاتيح", "ملعقة الأكل 🥄", "طائر بري", "قبعة شمس"], ans: 1 },
        { q: "ما معنى كلمة (دِريشَة)؟", opts: ["سيارة كبيرة", "شباك أو نافذة 🪟", "ملابس عرس", "سجادة"], ans: 1 },
        { q: "ما معنى كلمة (بُوجِي)؟", opts: ["لعبة أطفال", "شمعة احتراق السيارة ⚡", "نوع حلويات", "رئيس عصابة"], ans: 1 },
        { q: "ما معنى كلمة (مِصْطَبَة)؟", opts: ["صندوق أموال", "جلسة أمام البيوت 🛋️", "نوع سفن", "مستودع قمح"], ans: 1 },
        { q: "ما معنى كلمة (هَلَسْ)؟", opts: ["كلام تافه وموش جدي 🗣️", "ملابس ضيقة", "مرض عيون", "رقص شعبي"], ans: 0 },
        { q: "ما معنى كلمة (عَيِّلْ سِيسْ)؟", opts: ["ولد ذكي", "ولد ضعيف ودلوع 👦", "نوع أسماك", "موظف مطعم"], ans: 1 },
        { q: "ما معنى كلمة (دَابَا)؟", opts: ["الحين وفوراً ⏱️", "حيوان بري", "غداً صباحاً", "وجبة عشاء"], ans: 0 }
    ],
    yt: [
        { q: "من هو اليوتيوبر صاحب فكرة تحدي الـ 100 فرونك؟", opts: ["أبو فلة", "مستر بيست العرب", "بندريتا", "أحمد حسن"], ans: 0 },
        { q: "ما هو المحتوى الأساسي لليوتيوبر بندريتا؟", opts: ["ألعاب وجيمينج 🎮", "طبخ ومأكولات", "سفر وفلوغات", "تجارب علمية"], ans: 0 },
        { q: "يوتيوبر عربي شهير بتقديم محتوى الغموض والقصص الجنائية؟", opts: ["حسن سليمان", "أبو فلة", "أحمد مساد", "محمد مشيع"], ans: 2 },
        { q: "ما هي الجملة الشهيرة التي يبدأ بها ناجي القاق فيديوهاته؟", opts: ["يا هلا بالنشامى", "أهلاً يا جماعة 👋", "مرحباً بكم", "السلام عليكم"], ans: 1 },
        { q: "يوتيوبر أردني شهير بمقاطع التحديات الكوميدية مع عائلته؟", opts: ["أحمد أبو الرب", "جو حطاب", "عمر فاروق", "شرف الدين"], ans: 0 },
        { q: "ما هو اسم القناة التراثية الوثائقية لليوتيوبر جو حطاب؟", opts: ["سفر عشوائي", "جو حطاب 🗺️", "حول العالم", "ابن بطوطة"], ans: 1 },
        { q: "من هو اليوتيوبر الكويتي الشهير بلقب (أبو فلة)؟", opts: ["حسن سليمان 👑", "أحمد الشقيري", "مساعد الفوزان", "عبدالله الحسين"], ans: 0 },
        { q: "ما اسم سلسلة التحديات الشهيرة لليوتيوبر عادل (سحس)؟", opts: ["تحدي الطبخ", "تحدي الأكل الكميات الضخمة 🍔", "تحدي السفر", "تحدي الجيم"], ans: 1 },
        { q: "يوتيوبر وصانع محتوى شهير ببرنامج (خواطر) الرمضاني؟", opts: ["أحمد الشقيري 👑", "عمرو خالد", "مصطفى حسني", "علي نجم"], ans: 0 },
        { q: "ما اسم نادٍ وشركة الجيمينج التي أسسها اليوتيوبرز السعودي لوفان؟", opts: ["فالكونز 🦅", "باور", "بافس", "رعد"], ans: 0 },
        { q: "صانع محتوى سعودي شهير بتجارب السفر والأماكن الغامضة؟", opts: ["أنس إسكندر ✈️", "دايلر", "بدر صالح", "محمد طارق"], ans: 0 },
        { q: "ما اسم عائلة اليوتيوبرز الشهيرة بتقديم فلوغات يومية للأطفال؟", opts: ["عائلة مشيع 👨‍👦‍👦", "عائلة فيحان", "عائلة أنس وأصالة", "عائلة بدر"], ans: 0 },
        { q: "يوتيوبر سعودي شهير ببرنامج (إيش إللي) الكوميدي القديم؟", opts: ["بدر صالح 🎭", "فهد البتيري", "إبراهيم الخيرالله", "مؤيد الثقفي"], ans: 0 },
        { q: "ما هو اللقب الشهير لصانع المحتوى الرياضي مساعد الفوزان؟", opts: ["Msa3ed ⚽", "أبو نورة", "الكابتن", "المدرب"], ans: 0 },
        { q: "صانع محتوى أردني يقدم تجارب اجتماعية ومقالب حركية في الشارع؟", opts: ["ناجي القاق", "أحمد مساد 🎭", "عمر زوربا", "رغدة"], ans: 1 }
    ],
    math: [
        { q: "في الإحصاء، ما هو القيمة الأكثر تكراراً في مجموعة البيانات؟", opts: ["المتوسط الحسابي", "الوسيط", "المنوال 📊", "المدى"], ans: 2 },
        { q: "ما هو حاصل ضرب الرقم 7 في الرقم 8؟", opts: ["54", "56 🔢", "62", "48"], ans: 1 },
        { q: "إذا كان لدينا صندوق به 3 كرات حمراء و2 زرقاء، ما احتمال سحب زرقاء؟", opts: ["2/5 🎲", "3/5", "1/2", "1/5"], ans: 0 },
        { q: "ما هو الجذر التربيعي للعدد 81؟", opts: ["7", "8", "9 📐", "10"], ans: 2 },
        { q: "ما هي قيمة زوايا المثلث المستوي الكلية؟", opts: ["90 درجة", "180 درجة 🔺", "360 درجة", "270 درجة"], ans: 1 },
        { q: "ما هو الرقم الذي يمثل نصف الربع للعدد 80؟", opts: ["5 🔢", "10", "20", "40"], ans: 0 },
        { q: "كم يساوي 10% من العدد 500؟", opts: ["25", "50 📊", "100", "5"], ans: 1 },
        { q: "ما هو محيط المربع الذي طول ضلعه يساوي 5 سم؟", opts: ["15 سم", "20 سم 📏", "25 سم", "10 سم"], ans: 1 },
        { q: "رقم إذا ضربته في نفسه وأضفت للناتج 5 أصبح 30؟", opts: ["4", "5 🔢", "6", "7"], ans: 1 },
        { q: "ما هو العدد الأولي من بين الأعداد التالية؟", opts: ["4", "6", "7 🔢", "9"], ans: 2 },
        { q: "كم دقيقة توجد في جولة زمنية مدتها ثلاث ساعات ونصف؟", opts: ["180 دقيقة", "210 دقائق ⏱️", "150 دقيقة", "240 دقيقة"], ans: 1 },
        { q: "ما هو ناتج جمع الأعداد من 1 إلى 5 المتتالية؟", opts: ["10", "15 🔢", "20", "12"], ans: 1 },
        { q: "مستطيل طوله 6 سم وعرضه 4 سم، كم تكون مساحته؟", opts: px => ["20 سم", "24 سم 📐", "10 سم", "12 سم"], ans: 1 },
        { q: "ما هو مقلوب العدد الكسري 1/4؟", opts: ["2", "4 🔢", "0.25", "1"], ans: 1 },
        { q: "ما هي القيمة الرياضية التقريبية لثابت الدائرة (ط / باي)؟", opts: ["2.14", "3.14 📐", "1.14", "4.14"], ans: 1 }
    ],
    sports: [
        { q: "كم عدد اللاعبين الأساسيين في فريق كرة القدم الواحد؟", opts: ["9 لاعبين", "11 لاعباً ⚽", "10 لاعبين", "12 لاعباً"], ans: 1 },
        { q: "من هو اللاعب الحاصل على أكبر عدد من كرات الذهب؟", opts: ["رونالدو", "ليونيل ميسي 🇦🇷", "نيمار", "رونالدينيو"], ans: 1 },
        { q: "أي دولة استضافت بطولة كأس العالم لعام 2022؟", opts: ["البرازيل", "قطر 🇶🇦", "ألمانيا", "أفريقيا"], ans: 1 },
        { q: "كم مدة الشوط الواحد الأصلي في مباراة كرة القدم؟", opts: ["30 دقيقة", "45 دقيقة ⏱️", "60 دقيقة", "40 دقيقة"], ans: 1 },
        { q: "ما هو النادي الملقب بـ (الملكي) في إسبانيا؟", opts: ["برشلونة", "ريال مدريد 👑", "ليفربول", "سيتي"], ans: 1 },
        { q: "من هو المنتخب الفائز ببطولة كأس العالم لعام 2018؟", opts: ["كرواتيا", "فرنسا 🇫🇷", "البرازيل", "الأرجنتين"], ans: 1 },
        { q: "كم عدد البطاقات الصفراء التي تؤدي لطرد اللاعب مباشرة؟", opts: ["بطاقة واحدة", "بطاقتان 🟨", "ثلاث بطاقات", "أربع بطاقات"], ans: 1 },
        { q: "من هو الهداف التاريخي لبطولات كأس العالم لكرة القدم؟", opts: ["بيليه", "كلوزه 🇩🇪", "رونالدو", "ميسي"], ans: 1 },
        { q: "ما هي الدولة الشهيرة بلقب (السليساو) ولها 5 كؤوس عالم؟", opts: ["إيطاليا", "البرازيل 🇧🇷", "ألمانيا", "الأرجنتين"], ans: 1 },
        { q: "أي نادٍ إنجليزي يلقب بـ (الشياطين الحمر)؟", opts: ["تشيلسي", "مانشستر يونايتد 🔴", "ليفربول", "سيتي"], ans: 1 },
        { q: "من هو مدرب ريال مدريد التاريخي الذي حقق 3 أبطال متتالية؟", opts: ["مورينيو", "زيدان 👑", "أنشيلوتي", "جواردويلا"], ans: 1 },
        { q: "ما هي البطولة القارية التي تجمع أقوى أندية أوروبا؟", opts: ["الدوري الأوروبي", "دوري أبطال أوروبا 🏆", "السوبر", "كأس العالم للأندية"], ans: 1 },
        { q: "كم عدد حكام الساحة والمساعدين الأساسيين (بدون فار)؟", opts: ["3 حكام", "4 حكام 🏁", "5 حكام", "2 حكام"], ans: 1 },
        { q: "أين يلعب النجم العربي محمد صلاح حالياً؟", opts: ["تشيلسي", "ليفربول 🔴", "روما", "ريال مدريد"], ans: 1 },
        { q: "ما هي رياضة المضرب التي تلعب على طاولة صغيرة؟", opts: ["التنس الأرضي", "تنس الطاولة 🏓", "الريشة", "الاسكواش"], ans: 1 }
    ],
    girls: [
        { q: "ما هي الأداة المستخدمة لتكثيف وتطويل الرموش؟", opts: ["الروج", "الماسكارا 👁️", "البلشر", "الكونسيلر"], ans: 1 },
        { q: "ما هو الاسم الشائع للأداة التي تستخدم لتلوين الخدود؟", opts: ["الفاونديشن", "البلشر 💅", "الآيلاينر", "الهايلايتر"], ans: 1 },
        { q: "ما وظيفة منتج الـ (برايمر) قبل وضع المكياج؟", opts: ["تغيير لون العين", "تثبيت المكياج وتجهيز البشرة ✨", "إزالة الجلد", "تعطير الجسم"], ans: 1 },
        { q: "ما هو البيوتي بلندر (Beauty Blender)؟", opts: ["فرشاة شعر", "إسفنجة لدمج المكياج 🧽", "جهاز رموش", "وعاء صبغة"], ans: 1 },
        { q: "أي من الآتي يستخدم لإخفاء الهالات السوداء تحت العين؟", opts: ["التونر", "الكونسيلر 🧴", "المناكير", "البرونزر"], ans: 1 },
        { q: "ما هو المنتج الذي يستخدم لرسم حواف العين وجعلها مسحوبة؟", opts: ["الروج", "الآيلاينر 👁️", "المرطب", "المقشر"], ans: 1 },
        { q: "ما هي الخطوة الأساسية لترطيب الشفايف قبل الروج؟", opts: ["وضع الفاونديشن", "مرطب الشفاه 💄", "غسلها بماء", "وضع البودرة"], ans: 1 },
        { q: "ما هو المنتج الذي يعطي إضاءة ولمعة لعظام الخدود؟", opts: ["الكونسيلر", "الهايلايتر ✨", "البلشر", "التونر"], ans: 1 },
        { q: "ما وظيفة (بخاخ التثبيت - Setting Spray) بعد المكياج؟", opts: ["تفتيح البشرة", "تثبيت المكياج لساعات 💦", "إزالة المكياج", "ترطيب الشعر"], ans: 1 },
        { q: "أي أداة تستخدم لقص وترتيب حواف الأظافر؟", opts: ["المبرد", "القصافة 💅", "الملقط", "المقص"], ans: 1 },
        { q: "ما هو الـ (Micellar Water) الشهير عند البنات? ", opts: ["ماء لتعطير الجسم", "مزيل مكياج ومنظف 🧴", "مثبت للشعر", "كريم تفتيح"], ans: 1 },
        { q: "منتج سائل يوضع كطبقة أساس لتوحيد لون البشرة؟", opts: ["الهايلايتر", "الفاونديشن 🧴", "البلشر", "التونر"], ans: 1 },
        { q: "ما هي الأداة المستخدمة لرفع وقلب الرموش لأعلى؟", opts: ["فرشاة الحواجب", "مكبس الرموش 👁️", "الملقط", "مبرد الرموش"], ans: 1 },
        { q: "منتج يستخدم لتلوين الأظافر وإعطائها ألوان مميزة؟", opts: ["الروج", "المناكير 💅", "الآيلاينر", "الكونسيلر"], ans: 1 },
        { q: "ما هو الـ (Sheet Mask) الشائع للعناية بالبشرة؟", opts: ["قماش للمكياج", "قناع ورقي مرطب للوجه 🎭", "كريم تقشير", "صابون طبي"], ans: 1 }
    ]
};

let currentQ = 0; let totalScore = 0; let timeLeft = 20; let timerInterval; 
let activeQuestions = []; let selectedCategory = "dialect"; let canClick = true;

function selectCategory(cat) {
    selectedCategory = cat;
    document.querySelectorAll('.cat-card').forEach(card => card.classList.remove('selected'));
    document.getElementById(`cat-${cat}`).classList.add('selected');
    playAudio('tick');
}

function startGame() {
    const user = document.getElementById('username').value.trim();
    if (!user) return alert("الرجاء كتابة اسمك لتثبيته في البث يا غالي!");

    activeQuestions = [...megaChallengePool[selectedCategory]].sort(() => Math.random() - 0.5);

    document.getElementById('login-screen').classList.remove('active-screen');
    document.getElementById('game-screen').classList.add('active-screen');
    document.getElementById('host-name').innerText = user;

    const prefix = document.getElementById('question-prefix');
    if (selectedCategory === "math") prefix.innerText = "📊 تحدي الرياضيات والإحصاء:";
    else if (selectedCategory === "yt") prefix.innerText = "👑 تحدي مشاهير اليوتيوب:";
    else if (selectedCategory === "sports") prefix.innerText = "⚽ تحدي الكورة والرياضة:";
    else if (selectedCategory === "girls") prefix.innerText = "💅 تحدي البنات والمكياج:";
    else prefix.innerText = "📢 تحدي اللهجات العربية:";

    playAudio('correct');
    currentQ = 0; totalScore = 0; canClick = true;
    document.getElementById('total-score').innerText = totalScore;
    showQuestion();
}

function showQuestion() {
    canClick = true;
    if (currentQ >= activeQuestions.length) {
        clearInterval(timerInterval);
        document.getElementById('main-word').innerText = "🏆 كفو انتهى التحدي بالكامل!";
        document.getElementById('options-container').innerHTML = `<p style="grid-column: 1/-1; font-size: 1.4rem; font-weight: bold; color: var(--gold);">مجموع نقاط فزعة الشات هو: ${totalScore} نقطة!</p>`;
        document.getElementById('question-progress').innerText = `${activeQuestions.length}/${activeQuestions.length}`;
        document.getElementById('timer-display').innerText = "--";
        return;
    }

    const q = activeQuestions[currentQ];
    document.getElementById('main-word').innerText = q.q;
    document.getElementById('question-progress').innerText = `${currentQ + 1}/${activeQuestions.length}`;

    const container = document.getElementById('options-container');
    container.innerHTML = "";

    q.opts.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = "choice-btn";
        btn.id = `opt-btn-${idx}`;
        btn.innerText = `${idx + 1}. ${opt}`;
        btn.onclick = () => selectOption(idx);
        container.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 20;
    document.getElementById('timer-display').innerText = timeLeft;

    timerInterval = setInterval(() => {
        if (!canClick) return;
        timeLeft--;
        document.getElementById('timer-display').innerText = timeLeft;
        
        if (timeLeft <= 5 && timeLeft > 0) playAudio('tick');
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            playAudio('wrong');
            alert("⏱️ انتهى الوقت! ننتقل للسؤال التالي.");
            currentQ++;
            showQuestion();
        }
    }, 1000);
}

function selectOption(idx) {
    if (!canClick) return;
    canClick = false;
    clearInterval(timerInterval);
    
    const q = activeQuestions[currentQ];
    const clickedBtn = document.getElementById(`opt-btn-${idx}`);
    const correctBtn = document.getElementById(`opt-btn-${q.ans}`);

    if (idx === q.ans) {
        playAudio('correct');
        clickedBtn.classList.add('btn-correct-anim');
        totalScore += 10;
        document.getElementById('total-score').innerText = totalScore;
    } else {
        playAudio('wrong');
        clickedBtn.classList.add('btn-wrong-anim');
        if (correctBtn) correctBtn.classList.add('btn-correct-anim');
    }

    setTimeout(() => {
        currentQ++;
        showQuestion();
    }, 1500);
}

function resetGame() {
    clearInterval(timerInterval);
    document.getElementById('game-screen').classList.remove('active-screen');
    document.getElementById('login-screen').classList.add('active-screen');
}

window.onload = function() {
    buildBoardUI = () => {}; 
};
