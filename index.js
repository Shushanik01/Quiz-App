const h1 = document.getElementById('h1');
const container = document.getElementById('quiz-container');
const headQuestion = document.getElementById('question');
const answerBlock = document.getElementById('answer');
const nextBtn = document.getElementById('next');
const startBtn = document.getElementById('start');

let questionsArray = [
    {
        question: '🧼Դուք սեղմում եք լույսի անջատիչը: JS լեզվով ասած՝ ի՞նչ տեղի ունեցավ հենց նոր',
        answers: [
            { text: 'class-ը անջատում կամ միացնում ենք (toggle ենք անում)', patasxan: true },
            { text: 'Դուք հայտարարել եք փոփոխական', patasxan: false },
            { text: 'Դուք կատարել եք ֆունկցիա', patasxan: false },
            { text: 'Ցիկլ եք պտտում', patasxan: false }
        ]
    },
    {
        question: '📱Երբ սքրոլ եք անում Instagram-ում, և այն շարունակ նոր գրառումներ/փոստեր է բեռնում՝ ո՞րն է դրա ետևում թաքնված JS գաղտնիքը։',
        answers: [
            { text: 'map()', patasxan: false },
            { text: 'fetch()', patasxan: true },
            { text: 'localStorage', patasxan: false },
            { text: 'alert()', patasxan: false }
        ]
    },
    {
        question: '🦸‍♂️ Պատկերացրու դու Superhero ես, ու ամեն անգամ, երբ փրկում ես մեկին, աշխարհն ավելի լուսավոր է դառնում։ Ի՞նչ JS մեթոդ է սա քեզ հիշեցնում։',
        answers: [
            { text: 'setInterval() շարունակաբար ավելի պայծառ շողալու համար', patasxan: false },
            { text: 'appendChild() աշխարհին լույս ավելացնելու համար', patasxan: true },
            { text: 'querySelectorAll() լուսավորելու ամբողջ աշխարհը', patasxan: false },
            { text: 'clearTimeout() լուսավորությունը պակասացնելու համար', patasxan: false }
        ]
    },// 10, shushanikin asac havasarum@, [] + false -...., number(null) + undefined, undefined + 1
    {
        question: 'Ինչու՞ համակարգիչը գնաց բժշկի։ 🤒💻',
        answers: [
            { text: ' Նոր ստեղնաշար էր ուզում ⌨️', patasxan: false },
            { text: 'Վիրուս էր ընկել 🦠', patasxan: true },
            { text: 'Ծրագրային թարմացում էր ուզում 🔄', patasxan: false },
            { text: 'Կորցրել էր մկնիկը', patasxan: false }
        ]
    },
    {
        question: '🚗 Դու մեքենա ես վարում, բայց ամեն անգամ, երբ սեղմում ես գազի պեդալը, մեքենան ավելի դանդաղ է շարժվում։ JS լեզվով նշանակում է՝',
        answers: [
            { text: ' Դու դանդաղ for ցիկլ ես պտտում ⏳', patasxan: false },
            { text: 'Դու շատ անգամներ ես կանչել setTimeout ⏰', patasxan: false },
            { text: 'Դու localStorage չափից շատ ես օգտագործում 💾', patasxan: false },
            { text: 'Դու «խրված » ես մի promise շղթայում, որը երբեք լուծման/ավարտի չի հասնում 🔗❌', patasxan: true }
        ]
    },
    {
        question: '🚀 Երբ JavaScript ֆունկցիան async/await է օգտագործում, դա նման է՝',
        answers: [
            { text: ' Հերոսին, որը կանգ է առնում մինչև ընկերները կավարտեն գործը, հետո շարունակում է առաջ։', patasxan: true },
            { text: ' Տեսարանին, որտեղ բոլորը իրար են գոռում միաժամանակ։', patasxan: false },
            { text: 'Սխալ կոդ, որը երբեք չի աշխատում։', patasxan: false },
            { text: 'Պատրաստվող սուրճի րոպեներին սպասելուն՝ սարսափելի ձանձրույթով։', patasxan: false }
        ]
    },
    {
        question: '🎲 Եթե վեբ էջի տարրը (element) լինի կենդանի, ո՞ր կենդանին կլիներ JavaScript-ի «event listener»-ը:',
        answers: [
            { text: ' Հավ, որը միշտ ուշադիր է ձայներին', patasxan: true },
            { text: ' Գայլ, որը սպասում է որսի', patasxan: false },
            { text: 'Մուկ, որը վազում է երբ երաժշտություն է լսում', patasxan: false },
        ]
    },
    {
        question: 'Քո կոդում 20 նոր ֆունկցիա ունես, բայց մեկ էլ բոլորն էլ աշխատում են շատ դանդաղ։ Ո՞ր «JS party»-ն է ձախողվել.',
        answers: [
            { text: ' Դու անընդհատ սերտավորում ես օպերացիոն համակարգի սմարթֆոնով', patasxan: false },
            { text: ' Դու շատ setTimeout ունես՝ ամեն մի ֆունկցիա իր ժամանակին դադարում է աշխատել', patasxan: false },
            { text: 'Դու «Promise»-ների ցանցում ես՝ և ոչ մեկը չի ավարտվում⛓️🌀', patasxan: true },
            {text:'Դու զանգահարում ես 20 տարբեր fetch, բայց ոչ մեկը չի գալիս', patasxan:false}
        ]
    },
    {
        question: ` 🧠 Ի՞նչ կվերադարձնի false || 5 && null || 'JS `,
        answers: [
            { text: ' false', patasxan: false },
            { text: ' null', patasxan: false },
            { text: `'JS'`, patasxan: true },
            {text:'5', patasxan:false}
        ]
    },
    {
        question: ` 🧠 Ի՞նչ կվերադարձնի հետևյալ արտահայտությունը JavaScript-ում․ Number(null) + undefined `,
        answers: [
            { text: ' undefined', patasxan: false },
            { text: ' null', patasxan: false },
            { text: `0`, patasxan: false },
            {text:'NaN', patasxan:true}
        ]
    },
];

startBtn.addEventListener('click', () => {
    startBtn.classList.add('hide');
    h1.classList.add('hide');
    container.classList.remove('hide');
    startQuiz();
});

let currentIndex = 0;

function startQuiz() {
    function updateProgressBar() {
        const progress = ((currentIndex + 1) / questionsArray.length) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;
      }
      
    headQuestion.innerText = '';
    answerBlock.innerHTML = '';
    nextBtn.classList.add('hide');
    let currentQuestion = questionsArray[currentIndex];
    headQuestion.innerText = currentQuestion.question;
    updateProgressBar();

    currentQuestion.answers.forEach(element => {
        let button = document.createElement('button');
        button.classList.add('btn');
        button.innerText = element.text;
        button.dataset.patasxan = element.patasxan;
        answerBlock.appendChild(button);

        button.addEventListener('click', () => {
            const isCorrect = button.dataset.patasxan === 'true';
            button.classList.add(isCorrect ? 'correct' : 'wrong');

            Array.from(answerBlock.children).forEach(b => {
                b.disabled = true;
                if (b.dataset.patasxan === 'true') {
                    b.classList.add('correct');
                }
            });

            nextBtn.classList.remove('hide');
        });
    });
}
nextBtn.addEventListener('click',()=>{
    currentIndex++
    if(currentIndex < questionsArray.length){
        startQuiz();
    }else{
        container.classList.add('hide');
        h1.classList.remove('hide');
        h1.innerText = '🎉 Quiz complete!'
    }
})















