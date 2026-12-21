// StudyMaster Pro - Smarter Q&A Parser (Question mark and code-aware)

function parseQAPairs(text) {
    const lines = text.split('\n');
    const qaPairs = [];
    let currentQuestion = '';
    let currentAnswer = '';
    let collectingAnswer = false;

    // Regex for code-like lines
    const codeRegex = /[{};]|\b(public|private|class|def|function|#include|System|console|printf|var|let|const|import|export)\b/i;
    // Regex for question: ends with ? (optionally allow numbered questions)
    const questionRegex = /^\s*(\d+[.)]\s*)?(.+\?)\s*$/;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (questionRegex.test(line) && !codeRegex.test(line)) {
            // Save previous Q&A
            if (currentQuestion && currentAnswer) {
                qaPairs.push({
                    question: currentQuestion.trim(),
                    answer: currentAnswer.trim()
                });
            }
            // Start new question
            const match = line.match(questionRegex);
            currentQuestion = match[2] ? match[2].trim() : '';
            currentAnswer = '';
            collectingAnswer = true;
        } else if (collectingAnswer) {
            // Add to answer (including code blocks)
            if (line !== '') {
                currentAnswer += (currentAnswer ? '\n' : '') + line;
            }
        }
    }
    // Add last Q&A
    if (currentQuestion && currentAnswer) {
        qaPairs.push({
            question: currentQuestion.trim(),
            answer: currentAnswer.trim()
        });
    }
    return qaPairs;
}

function cleanText(text) {
    return text.replace(/\s+/g, ' ').trim();
}

function formatAnswer(answer) {
    // Format paragraphs and lists
    let formatted = answer.trim();
    formatted = formatted.replace(/\n\n+/g, '</p><p>'); // Paragraphs
    formatted = formatted.replace(/\n/g, '<br>'); // Line breaks
    formatted = formatted.replace(/^- (.+)$/gm, '<li>$1</li>'); // Lists
    formatted = formatted.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    formatted = formatted.replace(/<\/ul>\s*<ul>/g, '');
    return '<p>' + formatted + '</p>';
} 