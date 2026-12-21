// StudyMaster Pro - Main Application

// Initialize PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';

// Global variables
let qaData = [];
let studyStartTime = Date.now();
let viewedQuestions = new Set();

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    startTimer();
    loadSavedProgress();
});

function initializeEventListeners() {
    // File upload events
    document.getElementById('fileInput').addEventListener('change', handleFileSelect);
    
    // Study control events
    document.getElementById('expandAllBtn').addEventListener('click', expandAll);
    document.getElementById('collapseAllBtn').addEventListener('click', collapseAll);
    document.getElementById('randomQuestionBtn').addEventListener('click', showRandomQuestion);
    document.getElementById('searchBtn').addEventListener('click', toggleSearch);
    document.getElementById('exportBtn').addEventListener('click', exportNotes);
    document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);
    
    // Search events
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('searchClear').addEventListener('click', clearSearch);
    
    // Drag and drop
    const uploadContainer = document.getElementById('uploadContainer');
    uploadContainer.addEventListener('dragover', handleDragOver);
    uploadContainer.addEventListener('dragleave', handleDragLeave);
    uploadContainer.addEventListener('drop', handleDrop);
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--primary)';
    e.currentTarget.style.background = 'var(--surface-light)';
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--border)';
    e.currentTarget.style.background = 'var(--surface)';
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--border)';
    e.currentTarget.style.background = 'var(--surface)';
    
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
}

async function handleFileSelect(event) {
    const files = Array.from(event.target.files);
    await processFiles(files);
}

async function processFiles(files) {
    if (files.length === 0) return;

    showProgress();
    let allText = '';
    let hadError = false;

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        updateProgress((i / files.length) * 100, `Processing ${file.name}...`);

        try {
            let text = '';
            if (file.type === 'application/pdf') {
                text = await extractTextFromPDF(file);
            } else {
                text = await file.text();
            }
            allText += `\n\n=== ${file.name} ===\n\n${text}`;
            console.log(`Extracted text from ${file.name}:`, text.slice(0, 200));
        } catch (error) {
            hadError = true;
            console.error('Error processing file:', file.name, error);
            showError(`Error processing ${file.name}: ${error.message}`);
        }
    }

    updateProgress(100, 'Parsing Q&A pairs...');
    
    setTimeout(() => {
        try {
            qaData = parseQAPairs(allText);
            console.log('Parsed Q&A pairs:', qaData);
            displayQAPairs(qaData);
            hideProgress();
            if (qaData.length > 0) {
                showSuccess(`Successfully processed ${files.length} file(s) and found ${qaData.length} Q&A pairs!`);
            } else {
                showError('No Q&A pairs found. Please check your file format.');
            }
        } catch (err) {
            console.error('Error parsing Q&A pairs:', err);
            hideProgress();
            showError('Failed to parse Q&A pairs. Please check your file format.');
        }
    }, 500);
}

function showProgress() {
    document.getElementById('progressContainer').style.display = 'block';
}

function hideProgress() {
    setTimeout(() => {
        document.getElementById('progressContainer').style.display = 'none';
    }, 1000);
}

function updateProgress(percent, text) {
    document.getElementById('progressFill').style.width = `${percent}%`;
    document.getElementById('progressText').textContent = text;
}

function showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    successDiv.classList.add('show', 'success-animation');
    
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}

function showError(message) {
    const successDiv = document.getElementById('successMessage');
    successDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    successDiv.style.background = 'var(--accent)';
    successDiv.classList.add('show', 'error-shake');
    
    setTimeout(() => {
        successDiv.classList.remove('show');
        successDiv.style.background = 'var(--success)';
    }, 5000);
}

function startTimer() {
    setInterval(() => {
        const elapsed = Math.floor((Date.now() - studyStartTime) / 60000);
        document.getElementById('timeSpent').textContent = `${elapsed}m`;
    }, 60000);
}

function updateStudyProgress() {
    if (qaData.length === 0) return;
    
    const progress = Math.round((viewedQuestions.size / qaData.length) * 100);
    document.getElementById('studyProgress').textContent = `${progress}%`;
}

function toggleSearch() {
    const searchContainer = document.getElementById('searchContainer');
    const searchInput = document.getElementById('searchInput');
    
    if (searchContainer.style.display === 'none' || !searchContainer.style.display) {
        searchContainer.style.display = 'block';
        searchInput.focus();
    } else {
        searchContainer.style.display = 'none';
        clearSearch();
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const searchClear = document.getElementById('searchClear');
    
    if (searchTerm.length > 0) {
        searchClear.style.display = 'block';
    } else {
        searchClear.style.display = 'none';
    }
    
    const cards = document.querySelectorAll('.qa-card');
    
    cards.forEach((card, index) => {
        const question = qaData[index].question.toLowerCase();
        const answer = qaData[index].answer.toLowerCase();
        
        if (question.includes(searchTerm) || answer.includes(searchTerm)) {
            card.style.display = 'block';
            card.classList.add('fade-in');
        } else {
            card.style.display = 'none';
        }
    });
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    
    searchInput.value = '';
    searchClear.style.display = 'none';
    
    const cards = document.querySelectorAll('.qa-card');
    cards.forEach(card => {
        card.style.display = 'block';
    });
}

function toggleDarkMode() {
    // This could be expanded to support light mode in the future
    const body = document.body;
    body.classList.toggle('light-mode');
    
    const icon = document.querySelector('#darkModeBtn i');
    if (body.classList.contains('light-mode')) {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

function loadSavedProgress() {
    // Load saved progress from localStorage if available
    try {
        const savedProgress = localStorage.getItem('studyMasterProgress');
        if (savedProgress) {
            const progressData = JSON.parse(savedProgress);
            viewedQuestions = new Set(progressData.viewedQuestions || []);
            studyStartTime = Date.now() - (progressData.studyTime || 0);
        }
    } catch (error) {
        console.warn('Could not load saved progress:', error);
    }
}

function saveProgress() {
    const progressData = {
        viewedQuestions: Array.from(viewedQuestions),
        studyTime: Date.now() - studyStartTime,
        totalQuestions: qaData.length,
        timestamp: Date.now()
    };
    
    try {
        localStorage.setItem('studyMasterProgress', JSON.stringify(progressData));
    } catch (error) {
        console.warn('Could not save progress:', error);
    }
}

// Auto-save progress periodically
setInterval(saveProgress, 30000);

// Export functions
function exportNotes() {
    if (qaData.length === 0) {
        showError('No Q&A data to export');
        return;
    }
    
    let content = 'StudyMaster Pro - Exported Notes\n';
    content += '================================\n\n';
    
    qaData.forEach((pair, index) => {
        content += `Question ${index + 1}: ${pair.question}\n\n`;
        content += `Answer: ${pair.answer.replace(/<[^>]*>/g, '')}\n\n`;
        content += '---\n\n';
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `study-notes-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showSuccess('Notes exported successfully!');
}

// Study mode functions
function startQuizMode() {
    showError('Quiz Mode: Coming soon! This will test your knowledge with randomized questions.');
}

function startFlashcardMode() {
    showError('Flashcard Mode: Coming soon! This will show questions as flashcards for quick review.');
}

// Add stubs for missing functions
function expandAll() {
    // TODO: Implement expand all logic
    console.log('expandAll called');
}
function collapseAll() {
    // TODO: Implement collapse all logic
    console.log('collapseAll called');
}
function showRandomQuestion() {
    // TODO: Implement random question logic
    console.log('showRandomQuestion called');
} 