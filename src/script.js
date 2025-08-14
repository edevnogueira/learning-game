const question = document.getElementById('question');
const button = document.getElementById('next');
const list = document.getElementById('list');
const feedback = document.getElementById('feedback');
const heartsNum = document.getElementById('hearts-num');
const disableHeartsButton = document.getElementById('disable-hearts');
// Mudar layout e a estilização do CSS para ficar mais bonito visualmente OK!
// Mudar o set de questões OK!
// Identificar possível feature faltando para melhorar a experiência do jogador: + / -
// Ao finalizar o jogo, mostrar mais do que um aviso de que o jogo acabou (posso mudar o aviso apenas mudando para o botão "restart" e reiniciar o jogo se o "player" quiser)
// As respostas vão mudar de estilo: Quando acertar a opção, mostrar além da resposta certa (uma descrição detalhando a resposta). Quando a opção for a erra, mostrar o por que está errada. + / -
const setOfQuestions = [{
    question: "1°) What are the two modes of thinking to learn and solve problems?", 
    answers: ["Visual and Creative thinking", "Relax and Intuition thinking", "Diffuse and Focused thinking ", "Memory and Passive thinking"],
    rightAnswer: 2,
    explanations: ["Visual thinking can happen in both modes, and creativity is more tied to the diffuse mode specifically.", "Relaxation can help you enter diffuse mode, but it’s not an official “thinking mode”. Intuition is a product of chunked knowledge, not a separate mode.", "Focused mode helps with direct problem-solving, while diffuse mode allows broader connections and insights.", "Memory is an ability, not a mode, and “passive” thinking is not a recognized mode in learning science."]
}, 
{
    question: "2°) Which is the best use for diffuse mode thinking?",
    answers: ["Solving math equation", "Step-by-step thinking", "Deeply thinking", "Creative idea generation"],
    rightAnswer: 3,
    explanations: ["This is better suited to focused mode, which handles step-by-step problem solving. Diffuse mode is too broad and unfocused for detailed calculations.", "This is the hallmark of focused mode, where logic and precision matter. Diffuse mode is more about seeing the big picture.", "Deep thinking implies intense concentration, which is part of focused mode. Diffuse mode thrives on mental relaxation.", "Diffuse mode is used when you’re not intensely focused, so it helps your brain making unexpected connections between chunks."]
},
{
    question: "3°) Chunking refers to:",
    answers: ["Grouping information into meaningful units", "Using metaphors to understand ideas", "Spaced repetition learning", "Procrastinating a task"],
    rightAnswer: 0,
    explanations: ["Chunking is the mental process of grouping pieces of information together into a single, meaningful unit, or “chunk.”", "Metaphors are helpful learning tools, but they don’t group information into automatic “chunks.”", "Spaced repetition helps you remember chunks but isn’t the act of creating them.", "Procrastination is unrelated to chunk formation and actually prevents it by delaying practice."]
},
{
    question: "4°) What are the basic steps to form a chunk?",
    answers: ["Focus, Willpower, Understanding", "Focus, Understanding, Practice with context", "Big picture, Willpower, Sleep", "Re-reading , Focus, Big picture"],
    rightAnswer: 1,
    explanations: ["Willpower may help you start, but chunking requires practice with context to truly stick.", "Chunking is about building skills or knowledge that become automatic and useful. You can do it by getting full attention to the information, grasping the general meaning and practicing with different problems.", "Seeing the big picture is helpful, but without targeted practice, knowledge won’t chunk. Sleep aids consolidation but can’t form chunks on its own.", "Re-reading feels productive but doesn’t strengthen retrieval. Chunking needs active engagement and practice, not just passive review."]
},
{
    question: "5°) What technique uses short timed sessions to overcome procrastination?",
    answers: ["Memory palace", "Flashcards", "Chunking", "Pomodoro technique"],
    rightAnswer: 3,
    explanations: ["This is for memorization, not time management.", "These help recall, not reduce procrastination directly.", "Chunking builds knowledge, but it doesn’t specifically address procrastination habits.", "Pomodoro technique involves breaking tasks into short, focused intervals with rewards, making starting easier."]
},
{
    question: "6°) Why is “sleeping on it” considered helpful?",
    answers: ["It resets your motivation", "It increases focused thinking", "It clears toxins and reinforces learning during sleep", "It distracts you from hard tasks"],
    rightAnswer: 2,
    explanations: ["Sleep can help mood, but its learning benefit is tied to memory consolidation, not motivation alone.", "Sleep doesn’t automatically improve focused mode performance without prior learning.", "Sleep is important to help clean toxins from the brain and consolidate learning into long-term memory.", "Sleep isn’t avoidance; it’s an active biological process aiding brain function."]
},
{
    question: "7°) The memory palace technique involves:",
    answers: ["Writing notes on flashcards", "Grouping concepts into chunks", "Imagining items placed in familiar spatial locations", "Repeating definitions out loud"],
    rightAnswer: 2,
    explanations: ["Flashcards are retrieval tools, not spatial association techniques.", "Chunks can be stored in a memory palace, but grouping alone is not the palace technique.", "The memory palace technique enhances memorization by associating items with spatial locations in a familiar mental map.", "This helps recall through repetition, but it’s not the spatial visualization core of the method."]
},
{
    question: "8°) Recall practice strengthens memory by:",
    answers: ["Forcing active retrieval of information ", "Creating metaphorical representations", "Highlighting text repeatedly", "Re-reading material multiple times"],
    rightAnswer: 0,
    explanations: ["Active recall forces you to reconstruct knowledge, strengthening the neural connections.", "Metaphors can clarify concepts but don’t directly strengthen retrieval ability.", "Highlighting can give a false sense of mastery without testing recall.", "Passive rereading feels productive but is less effective than active retrieval."]
},
{
    question: "9°) Integrating a flashcard retrieval system helps by:",
    answers: ["Encouraging spaced repetition", "Enhancing procrastination", "Avoiding mnemonic use", "Reducing memory load"],
    rightAnswer: 0,
    explanations: ["Spaced repetition introduces time gaps between reviews, strengthening recall over time.", "Structured review reduces procrastination, not increases it.", "Mnemonics can still be part of spaced review; the two aren’t mutually exclusive.", "It doesn’t reduce the amount you need to learn, just helps retain it better."]
},
{
    question: "10°) Trying to memorize everything at once can lead to:",
    answers: ["Better test performance", "Improved long-term retention", "More effective chunking", "Illusions of competence"],
    rightAnswer: 3,
    explanations: ["Cramming often leads to short-term memory, not long-term retention.", "Without spaced review, most crammed material fades quickly.", "Chunking requires time and varied practice, not last-minute memorization.", "Illusions of competence happen when you think you understand something, but you actually don’t. Real learning happens when you actively test yourself."]
},
{
    question: "11°) Which technique mixes up your study problems to become flexible and creative?",
    answers: ["Einstellung", "Deliberate Practice", "Interleaving ", "Overlearning"],
    rightAnswer: 2,
    explanations: ["This is a cognitive bias where you stick to old solutions, not a learning strategy.", "This focuses on targeted improvement, but not necessarily on mixing topics.", "Interleaving is when you practice different types of problems or topics together, instead of just one.", "Overlearning reinforces one type of problem, which can hurt adaptability."]
},
{
    question: "12°) What happens when your brain shifts attention to something more pleasant?",
    answers: ["You improve focus", "You avoid the task and feel short-term relief", "You strengthen your discipline", "You build better study habits"],
    rightAnswer: 1,
    explanations: ["Switching to something pleasant is avoidance, not focus.", "Procrastination is not just laziness. It's tied to your brain's wiring and emotional response.", "Giving in to distraction weakens, not strengthens, your habit control.", "Avoidance reinforces procrastination loops."]
},
{
    question: "13°) What term describes the automatic habits you do without thinking?",
    answers: ["Willpower", "Zombie mode", "Focused mode", "Chunking"],
    rightAnswer: 1,
    explanations: ["Willpower is conscious effort, not automatic action.", "Zombie mode is when your brain handles the task without much effort.", "Focused mode is deliberate thinking, not mindless habit execution.", "Chunks are useful learned patterns, but “zombie mode” refers to running them without awareness."]
},
{
    question: "14°) What is product thinking focused on?",
    answers: ["The outcome", "The habit", "The process", "Distractions"],
    rightAnswer: 0,
    explanations: ["Product thinking triggers pain or avoidance by feeling overwhelming.", "This is part of process thinking, not product thinking.", "Process thinking is about the system or routine you follow, the journey.", "These are obstacles, not the focus of product thinking."]
},
{
    question: "15°) Which element of the habit loop is most important for long-term change?",
    answers: ["Cue", "Routine", "Reward", "Belief"],
    rightAnswer: 3,
    explanations: ["While cues are essential for starting the chain of behavior, they don’t guarantee the habit will persist when things get stressful or inconvenient.", "Routines help reinforce habits through repetition, but they depend on motivation and consistency. Without belief in why you’re doing it, routines can break easily when life gets busy or challenging.", "Rewards alone create habits that rely on external motivation, meaning they can weaken over time if the reward stops or becomes less appealing.", "When things get tough or stressful, it’s easy to fall back into old habits. But belief is what pushes you to keep going."]
}]

let clicked = false;
let hearts = 5;
let heartSystemIsEnabled = true;
let currentQuestion = 0;
//Momento em que aparecerá as perguntas
const initialScreen = () => {
    currentQuestion = 0;
    feedback.innerHTML = "";
    button.textContent = "Next Question"
    hearts = 5;
    updateHeartScreen();
    //function que insere as opções da pergunta atual
    showQuestion();
};

const showQuestion = () => {
    const quest = setOfQuestions[currentQuestion];
    question.innerHTML = `<h2>${quest.question}</h2>`;
    list.innerHTML = "";
    button.disabled = true;
    quest.answers.forEach((answer, index) => {
        const item = document.createElement('li');
        item.classList.add('list')
        item.innerHTML = `<a href="#">${answer}</a>`;
        item.addEventListener('click', (event) => {
            if (clicked || event.target.style.backgroundColor === "red") return;
            const clickItem = event.target;
            const answerClick = index;
            disableLinks();
            wrongOrRight(answerClick, clickItem, quest)
        })
        list.appendChild(item);
    });
}

const updateHeartScreen = () => {
    heartsNum.innerText = hearts;
    if (hearts <= 0) {
        gameOver();
    }
}

//desabilita a ação de clicar nos links até que a tentativa seja reiniciada
const disableLinks = () => {
    const allLinks = document.querySelectorAll('.list a')
    allLinks.forEach(link => {
        if (link.classList.contains('disabled-link')) {
            link.classList.remove('disabled-link');
            clicked = false;
            button.textContent = "Next Question";
            button.disabled = true;
        } else {
            link.classList.add('disabled-link');
            clicked = true;
        }
    })
}

const wrongOrRight = (answerClick, clickItem, quest) => {
    button.disabled = false;
    const fbAnswer = quest.explanations;
    if (answerClick === quest.rightAnswer) {
        clickItem.style.backgroundColor = "green";
        clickItem.style.color = "white";
        feedback.innerHTML = `
            <p style="color:green" class="result">${fbAnswer[answerClick]}</p>
        `;
    } else {
        clickItem.style.backgroundColor = "red";
        clickItem.style.color = "white";
        feedback.innerHTML = `
            <p style="color:red" class="result">${fbAnswer[answerClick]}</p>
        `;
        button.textContent = "Try Again!";
        if (heartSystemIsEnabled) {
            hearts--;
            updateHeartScreen();
        }
    }
}

const disableHeartSystem = () => {
    heartSystemIsEnabled = !heartSystemIsEnabled;
    disableHeartsButton.innerText = heartSystemIsEnabled ? "Disable Hearts" : "Enable Hearts";
    document.getElementById('hearts').style.display = heartSystemIsEnabled ? "flex" : "none";
}

const gameOver = () => {
    question.innerHTML = `<h2>💔 Game Over! You ran out of hearts!</h2>`;
    list.innerHTML = "";
    feedback.innerHTML = `<p>Press the "Restart" to play again!</p>`;
    button.innerText = "Restart";
}

button.addEventListener('click', () => {
    if (button.textContent === "Next Question") {
        if (currentQuestion < setOfQuestions.length - 1) {
            currentQuestion++;
            feedback.innerHTML = "";
            showQuestion()
            clicked = false
        } else {
            question.innerHTML = `<h2>🎉 Congratulations! You completed the game!</h2>`;
            list.innerHTML = "";
            feedback.innerHTML = `<p>If you want to play again, click on the "Restart" button!</p>`;
            button.innerText = "Restart";
        };
    } else if (button.textContent === "Try Again!"){
        disableLinks();
    } else if (button.textContent === "Restart") {
        clicked = false;
        initialScreen();
    }
})

initialScreen()