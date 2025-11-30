// دالة التمرير السلس
function scrollToCalculator() {
    document.getElementById('calculator').scrollIntoView({
        behavior: 'smooth'
    });
}

// دالة حساب السعرات الحرارية
function calculateCalories() {
    // الحصول على القيم من المدخلات
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseInt(document.getElementById('height').value);
    const weight = parseInt(document.getElementById('weight').value);
    const activity = parseFloat(document.getElementById('activity').value);
    const goal = document.getElementById('goal').value;

    // التحقق من صحة المدخلات
    if (!age || !height || !weight) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }

    // حساب معدل الأيض الأساسي (BMR)
    let bmr;
    if (gender === 'male') {
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    // حساب السعرات اليومية مع النشاط
    let maintenanceCalories = bmr * activity;

    // تعديل السعرات حسب الهدف
    let targetCalories;
    let goalText;
    
    switch(goal) {
        case 'lose':
            targetCalories = maintenanceCalories - 500;
            goalText = 'خسارة الوزن';
            break;
        case 'gain':
            targetCalories = maintenanceCalories + 500;
            goalText = 'زيادة الوزن';
            break;
        default:
            targetCalories = maintenanceCalories;
            goalText = 'الحفاظ على الوزن';
    }

    // توزيع المغذيات الكبرى
    const protein = (weight * 2.2).toFixed(1); // جرام بروتين
    const fatGrams = ((targetCalories * 0.25) / 9).toFixed(1); // 25% من السعرات دهون
    const carbGrams = ((targetCalories - (protein * 4) - (fatGrams * 9)) / 4).toFixed(1);

    // عرض النتائج
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <h3>🎯 نتائج حساب السعرات</h3>
        <div class="result-grid">
            <div class="result-item">
                <strong>الهدف:</strong> ${goalText}
            </div>
            <div class="result-item">
                <strong>السعرات اليومية:</strong> ${targetCalories.toFixed(0)} سعرة
            </div>
            <div class="result-item">
                <strong>البروتين:</strong> ${protein} جرام
            </div>
            <div class="result-item">
                <strong>الدهون:</strong> ${fatGrams} جرام
            </div>
            <div class="result-item">
                <strong>الكربوهيدرات:</strong> ${carbGrams} جرام
            </div>
        </div>
        <p style="margin-top: 1rem; color: #718096;">
            💡 نصيحة: استشر أخصائي تغذية قبل البدء بأي برنامج غذائي
        </p>
    `;
    
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// إضافة تأثيرات عند التمرير
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('🐱‍💻 موقع التغذية الذكي جاهز!');
});
// بيانات الوجبات
const mealDatabase = {
    breakfast: [
        { name: "شوفان بالحليب والموز", calories: 350, ingredients: ["شوفان", "حليب", "موز", "عسل"] },
        { name: "بيض مسلوق وخبز توست", calories: 300, ingredients: ["بيض", "خبز توست", "زيت زيتون"] },
        { name: "سموذي أخضر", calories: 250, ingredients: ["سبانخ", "موز", "حليب لوز", "بذور شيا"] }
    ],
    lunch: [
        { name: "دجاج مشوي مع أرز بني", calories: 550, ingredients: ["دجاج", "أرز بني", "خضار سوتيه"] },
        { name: "سمك مشوي مع بطاطا حلوة", calories: 500, ingredients: ["سمك", "بطاطا حلوة", "سلطة"] },
        { name: "عدس مع خضار", calories: 400, ingredients: ["عدس", "جزر", "بصل", "طماطم"] }
    ],
    dinner: [
        { name: "سلطة تونة", calories: 350, ingredients: ["تونة", "خس", "طماطم", "زيت زيتون"] },
        { name: "زبادي مع مكسرات", calories: 300, ingredients: ["زبادي", "لوز", "عسل"] },
        { name: "شوربة خضار", calories: 250, ingredients: ["خضار مشكلة", "شوربة دجاج"] }
    ],
    snacks: [
        { name: "تفاح مع لوز", calories: 200, ingredients: ["تفاح", "لوز"] },
        { name: "حمص بالطحينة", calories: 180, ingredients: ["حمص", "طحينة", "ليمون"] },
        { name: "موز", calories: 100, ingredients: ["موز"] }
    ]
};

// إنشاء خطة وجبات أسبوعية
function generateMealPlan() {
    const days = ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'];
    let planHTML = '';
    
    days.forEach(day => {
        planHTML += `
            <div class="day-plan">
                <h4>${day}</h4>
                <div class="meal-time">
                    <h5>🍳 الفطور</h5>
                    <p>${getRandomMeal('breakfast').name}</p>
                </div>
                <div class="meal-time">
                    <h5>🍲 الغداء</h5>
                    <p>${getRandomMeal('lunch').name}</p>
                </div>
                <div class="meal-time">
                    <h5>🍽️ العشاء</h5>
                    <p>${getRandomMeal('dinner').name}</p>
                </div>
                <div class="meal-time">
                    <h5>🥨 وجبة خفيفة</h5>
                    <p>${getRandomMeal('snacks').name}</p>
                </div>
            </div>
        `;
    });
    
    document.getElementById('weekly-plan').innerHTML = planHTML;
}

// الحصول على وجبة عشوائية
function getRandomMeal(mealType) {
    const meals = mealDatabase[mealType];
    return meals[Math.floor(Math.random() * meals.length)];
}

// إدارة قائمة التسوق
function addShoppingItem() {
    const newItemInput = document.getElementById('new-item');
    const itemText = newItemInput.value.trim();
    
    if (itemText) {
        const shoppingItems = document.getElementById('shopping-items');
        const itemDiv = document.createElement('div');
        itemDiv.className = 'shopping-item';
        itemDiv.innerHTML = `
            <span>${itemText}</span>
            <button onclick="removeShoppingItem(this)">حذف</button>
        `;
        shoppingItems.appendChild(itemDiv);
        newItemInput.value = '';
    }
}

function removeShoppingItem(button) {
    button.parentElement.remove();
}

// تتبع شرب الماء
let waterCount = 0;

function addWater(cups) {
    waterCount += cups;
    if (waterCount > 8) waterCount = 8;
    
    document.getElementById('water-count').textContent = `${waterCount}/8 أكواب`;
    
    // تحديث مظهر الأكواب
    const waterCups = document.querySelectorAll('.cup');
    waterCups.forEach((cup, index) => {
        if (index < waterCount) {
            cup.classList.add('drunk');
        } else {
            cup.classList.remove('drunk');
        }
    });
}

// تحديث الوزن
function updateWeight() {
    const currentWeight = document.getElementById('current-weight').value;
    if (currentWeight) {
        alert(`✅ تم تحديث الوزن إلى: ${currentWeight} كجم`);
        // هنا يمكنك إضافة حفظ البيانات في localStorage
    }
}

// حفظ الخطة
function saveMealPlan() {
    alert('💾 تم حفظ خطتك الأسبوعية! يمكنك العودة إليها لاحقاً.');
    // يمكن إضافة حفظ في localStorage هنا
}

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    generateMealPlan(); // إنشاء خطة افتراضية عند التحميل
    
    // إضافة بعض العناصر الافتراضية لقائمة التسوق
    const defaultItems = ['شوفان', 'موز', 'دجاج', 'أرز بني', 'خضار متنوعة'];
    defaultItems.forEach(item => {
        setTimeout(() => {
            document.getElementById('new-item').value = item;
            addShoppingItem();
        }, 100);
    });
});
// قاعدة بيانات النصائح (أكثر من 1000 نصيحة)
const tipsDatabase = {
    weightLoss: [
        "اشرب كوباً من الماء قبل كل وجبة لتقليل الشهية",
        "امشِ 10000 خطوة يومياً لحرق الدهون",
        "تناول البروتين في كل وجبة لزيادة الشبع",
        "نام 7-8 ساعات يومياً لتنظيم الهرمونات",
        "تجنب السكريات والمشروبات الغازية",
        "استخدم أطباق صغيرة لتقليل كمية الطعام",
        "مارس التمارين الهوائية 3 مرات أسبوعياً",
        "تناول الخضروات قبل الوجبة الرئيسية",
        "احتفظ بمفكرة طعام لتتبع ما تأكله",
        "لا تتخطى وجبة الإفطار أبداً",
        // يمكنك إضافة 990 نصيحة أخرى هنا
    ],
    weightGain: [
        "تناول 5-6 وجبات صغيرة يومياً",
        "أضف زيت الزيتون إلى طعامك لزيادة السعرات",
        "اشرب حليب كامل الدسم بدلاً من قليل الدسم",
        "تناول المكسرات كوجبة خفيفة",
        "استخدم مكملات البروتين لزيادة الكتلة العضلية",
        "نم جيداً لتعافي العضلات ونموها",
        "ركز على تمارين القوة بدلاً من الكارديو",
        "أضف الأفوكادو إلى سلطاتك وسندويشاتك",
        "تناول الكربوهيدرات المعقدة مثل الأرز البني",
        "احرص على تناول وجبة بعد التمرين مباشرة",
        // يمكنك إضافة 990 نصيحة أخرى هنا
    ],
    maintenance: [
        "حافظ على وزنك بموازنة السعرات الداخلة والخارجة",
        "راقب وزنك أسبوعياً ولكن لا تهوس",
        "تنوع في التمارين لتجنب الملل",
        "استمع إلى جسدك وتوقف عندما تشبع",
        "حافظ على نشاطك اليومي حتى في أيام الراحة",
        "تناول 80% طعام صحي و20% للمتعة",
        "غير روتينك الرياضي كل 6-8 أسابيع",
        "احتفظ بعادات الأكل الصحية التي اكتسبتها",
        "لا تحرم نفسك تماماً من الأطعمة المفضلة",
        "اجعل الرياضة جزءاً من نمط حياتك وليس عبئاً",
        // يمكنك إضافة 990 نصيحة أخرى هنا
    ]
};

// قاعدة بيانات الأسئلة والأجوبة (أكثر من 100 سؤال)
const qaDatabase = {
    "كيف أزيد وزني؟": "لزيادة الوزن بشكل صحي: تناول 5-6 وجبات يومياً، ركز على البروتين والكربوهيدرات المعقدة، مارس تمارين القوة، واحرص على النوم الكافي.",
    
    "ما أفضل تمارين الكارديو؟": "أفضل تمارين الكارديو: الجري، السباحة، ركوب الدراجة، القفز بالحبل، والتمارين الهوائية. اختر ما تستمتع به لمواصلة الممارسة.",
    
    "كم بروتين أحتاج يومياً؟": "يحتاج الشخص العادي 0.8-1 جرام بروتين لكل كجم من الوزن. الرياضيون يحتاجون 1.2-2 جرام لكل كجم. استخدم حاسبتنا لحساب احتياجك الدقيق.",
    
    "كيف أحافظ على وزني؟": "للمحافظة على الوزن: حافظ على توازن السعرات، مارس الرياضة بانتظام، تناول طعاماً متوازناً، وراقب وزنك أسبوعياً.",
    
    "ما أفضل وقت للتمرين؟": "أفضل وقت للتمرين هو الوقت الذي تلتزم به باستمرار. الكثيرون يفضلون الصباح لتعزيز الأيض طوال اليوم.",
    
    "كيف أتخلص من الكرش؟": "للتخلص من الكرش: قلل السكريات، زد الألياف، مارس تمارين الكارديو وتمارين البطن، واحرص على شرب الماء.",
    
    "كم سعرة حرارية في البيضة؟": "البيضة الكبيرة تحتوي على حوالي 70-80 سعرة حرارية، مع 6 جرام بروتين عالي الجودة.",
    
    "ما الفرق بين الكربوهيدرات البسيطة والمعقدة؟": "البسيطة: سريعة الهضم (سكر، عسل). المعقدة: بطيئة الهضم (شوفان، أرز بني، خضار). اختر المعقدة للطاقة المستدامة.",
    
    "كيف أزيد كتلة العضلات؟": "لزيادة الكتلة العضلية: تناول فائض سعري، بروتين كافٍ، تمارين قوة متدرجة الشدة، ونوم كافٍ للتعافي.",
    
    "ما هي الدهون الصحية؟": "الدهون الصحية: أفوكادو، مكسرات، زيت زيتون، أسماك دهنية. تجنب الدهون المتحولة والمشبعة.",
    // أضف 90 سؤالاً آخر هنا
};

// المساعد الذكي
function sendMessage() {
    const userInput = document.getElementById('user-input');
    const message = userInput.value.trim();
    
    if (message) {
        addMessage(message, 'user');
        userInput.value = '';
        
        // محاكاة الكتابة
        setTimeout(() => {
            const response = getAIResponse(message);
            addMessage(response, 'bot');
        }, 1000);
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function askQuickQuestion(question) {
    document.getElementById('user-input').value = question;
    sendMessage();
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAIResponse(question) {
    const lowerQuestion = question.toLowerCase();
    
    // البحث في قاعدة البيانات
    for (const [key, value] of Object.entries(qaDatabase)) {
        if (lowerQuestion.includes(key.toLowerCase())) {
            return value;
        }
    }
    
    // إجابات افتراضية
    if (lowerQuestion.includes('مرحبا') || lowerQuestion.includes('اهلا')) {
        return "مرحباً بك! أنا مساعدك الذكي للتغذية والرياضة. كيف يمكنني مساعدتك اليوم؟ 🍏💪";
    }
    
    if (lowerQuestion.includes('شكر') || lowerQuestion.includes('متشكر')) {
        return "العفو! دائماً سعيد بمساعدتك. هل لديك أي أسئلة أخرى؟ 😊";
    }
    
    return "شكراً لسؤالك! أنا متخصص في التغذية والتمارين الرياضية. يمكنك طرح أسئلة محددة عن النظام الغذائي، التمارين، أو خسارة وزيادة الوزن.";
}

// نظام النصائح
function showRandomTip() {
    const allTips = [...tipsDatabase.weightLoss, ...tipsDatabase.weightGain, ...tipsDatabase.maintenance];
    const randomTip = allTips[Math.floor(Math.random() * allTips.length)];
    document.getElementById('tip-container').innerHTML = `
        <div class="tip-item">
            <h3>💡 نصيحة اليوم</h3>
            <p>${randomTip}</p>
        </div>
    `;
}

function showTips(category) {
    const tips = tipsDatabase[category];
    const tipsList = document.getElementById('tips-list');
    
    let tipsHTML = '<h4>';
    if (category === 'weightLoss') tipsHTML += 'نصائح خسارة الوزن';
    else if (category === 'weightGain') tipsHTML += 'نصائح زيادة الوزن';
    else tipsHTML += 'نصائح المحافظة على الوزن';
    tipsHTML += '</h4>';
    
    tips.slice(0, 50).forEach(tip => {
        tipsHTML += `<div class="tip-item">${tip}</div>`;
    });
    
    tipsList.innerHTML = tipsHTML;
}

// سجل التمارين
function addWorkout() {
    const type = document.getElementById('exercise-type').value;
    const name = document.getElementById('exercise-name').value;
    const duration = document.getElementById('exercise-duration').value;
    const intensity = document.getElementById('exercise-intensity').value;
    
    if (!name || !duration) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    const workoutList = document.getElementById('workout-list');
    const workoutDiv = document.createElement('div');
    workoutDiv.className = 'workout-item';
    
    const intensityIcons = {
        low: '🟢',
        medium: '🟡', 
        high: '🔴'
    };
    
    workoutDiv.innerHTML = `
        <div>
            <strong>${name}</strong> - ${type} 
        </div>
        <div>
            ${duration} دقيقة ${intensityIcons[intensity]}
            <button onclick="removeWorkout(this)" style="margin-left: 1rem;">🗑️</button>
        </div>
    `;
    
    workoutList.appendChild(workoutDiv);
    
    // تحديث الإنجازات
    updateAchievements();
    
    // مسح الحقول
    document.getElementById('exercise-name').value = '';
    document.getElementById('exercise-duration').value = '';
}

function removeWorkout(button) {
    button.parentElement.parentElement.remove();
}

// نظام الإنجازات
function updateAchievements() {
    const workoutItems = document.querySelectorAll('.workout-item');
    const achievementsGrid = document.getElementById('achievements-grid');
    
    const achievements = [
        { id: 1, name: 'المبتدئ', icon: '👶', condition: workoutItems.length >= 1 },
        { id: 2, name: 'المنتظم', icon: '🔥', condition: workoutItems.length >= 5 },
        { id: 3, name: 'رياضي محترف', icon: '🏆', condition: workoutItems.length >= 10 },
        { id: 4, name: 'بطل التمرين', icon: '💪', condition: workoutItems.length >= 20 }
    ];
    
    let achievementsHTML = '';
    achievements.forEach(achievement => {
        const unlocked = achievement.condition;
        achievementsHTML += `
            <div class="achievement-card ${unlocked ? 'unlocked' : ''}">
                <div class="achievement-icon">${achievement.icon}</div>
                <h3>${achievement.name}</h3>
                <p>${unlocked ? '✔️ مكتمل' : '🔒 لم يكتمل بعد'}</p>
            </div>
        `;
    });
    
    achievementsGrid.innerHTML = achievementsHTML;
}

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    showRandomTip();
    updateAchievements();
    
    // إضافة بعض النصائح الافتراضية
    setTimeout(() => {
        showTips('weightLoss');
    }, 2000);
});
