// Placeholder for Q&A card logic 

// StudyMaster Pro - Q&A Cards Component

function displayQAPairs(qaPairs) {
    const qaContainer = document.getElementById('qaCards');
    const qaStats = document.getElementById('qaStats');
    qaContainer.innerHTML = '';

    if (qaPairs.length === 0) {
        qaContainer.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h3>No Q&A pairs found</h3>
                <p>Try uploading a file with clearer question and answer formatting</p>
                <p>Supported formats:</p>
                <ul style="text-align: left; max-width: 400px; margin: 0 auto;">
                    <li>1. What is ...?</li>
                    <li>2) How does ...?</li>
                </ul>
            </div>
        `;
        return;
    }

    document.getElementById('totalQuestions').textContent = qaPairs.length;
    qaStats.style.display = 'grid';

    qaPairs.forEach((pair, index) => {
        const card = document.createElement('div');
        card.className = 'qa-card fade-in';
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.textAlign = 'left';
        card.style.padding = '2rem 2rem 1.5rem 2rem';
        card.style.marginBottom = '2rem';
        card.style.background = 'var(--surface)';
        card.style.borderRadius = '18px';
        card.style.boxShadow = '0 4px 24px rgba(99,102,241,0.08)';
        card.style.border = '1.5px solid var(--border)';

        // Format answer preview and modal
        let answerHtml = formatAnswer(pair.answer);
        let preview = answerHtml;
        let needsModal = false;
        if (pair.answer.length > 300) {
            preview = formatAnswer(pair.answer.slice(0, 300) + '...');
            needsModal = true;
        }

        card.innerHTML = `
            <div class="question-header" style="padding-bottom: 1rem; font-size: 1.15rem; font-weight: 600; display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center;">
                    <span class="question-number" style="background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; padding: 0.5rem 1.2rem; border-radius: 20px; font-weight: 600; font-size: 1rem; margin-right: 1rem;">${index + 1}</span>
                    <span class="question-text" style="color: var(--text);">${pair.question}</span>
                </div>
                <button class="delete-card-btn" onclick="deleteQACard(${index})" style="background: none; border: none; color: var(--accent); font-size: 1.3rem; cursor: pointer; margin-left: 1rem;" title="Delete this card"><i class="fas fa-trash"></i></button>
            </div>
            <div class="answer-content" id="answer-${index}" style="margin-top: 0.5rem;">
                <div class="answer-inner" style="color: var(--text-muted); font-size: 1.05rem;">
                    ${preview}
                    ${needsModal ? `<button class=\"view-full-btn\" onclick=\"showFullAnswerModal(${index})\" style=\"margin-top: 1rem; background: var(--primary); color: white; border: none; border-radius: 8px; padding: 0.5rem 1.2rem; cursor: pointer; font-weight: 500;\">View Full Answer</button>` : ''}
                </div>
            </div>
        `;
        qaContainer.appendChild(card);
    });

    // Modal container (one for all)
    if (!document.getElementById('fullAnswerModal')) {
        const modal = document.createElement('div');
        modal.id = 'fullAnswerModal';
        modal.style.display = 'none';
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100vw';
        modal.style.height = '100vh';
        modal.style.background = 'rgba(15,15,35,0.85)';
        modal.style.zIndex = '9999';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.innerHTML = `
            <div id="modalContent" style="background: var(--surface); color: var(--text); max-width: 700px; width: 90vw; max-height: 80vh; overflow-y: auto; border-radius: 18px; padding: 2rem; position: relative; box-shadow: 0 8px 40px rgba(99,102,241,0.18);">
                <button onclick="closeFullAnswerModal()" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; color: var(--text-muted); font-size: 1.5rem; cursor: pointer;"><i class="fas fa-times"></i></button>
                <div id="modalAnswerContent"></div>
            </div>
        `;
        document.body.appendChild(modal);
    }
}

// Modal logic (global for simplicity)
window.showFullAnswerModal = function(index) {
    const modal = document.getElementById('fullAnswerModal');
    const content = document.getElementById('modalAnswerContent');
    content.innerHTML = formatAnswer(qaData[index].answer);
    modal.style.display = 'flex';
};
window.closeFullAnswerModal = function() {
    document.getElementById('fullAnswerModal').style.display = 'none';
};

// Delete card logic (global for simplicity)
window.deleteQACard = function(index) {
    // Remove from qaData and re-render
    qaData.splice(index, 1);
    displayQAPairs(qaData);
    // Update stats
    document.getElementById('totalQuestions').textContent = qaData.length;
};

function toggleAnswer(index) {
    const answer = document.getElementById(`answer-${index}`);
    const icon = document.getElementById(`icon-${index}`);
    
    answer.classList.toggle('expanded');
    icon.classList.toggle('rotated');
    
    if (answer.classList.contains('expanded')) {
        viewedQuestions.add(index);
        updateProgress();
        
        // Highlight code blocks when answer is expanded
        setTimeout(() => {
            if (typeof Prism !== 'undefined') {
                Prism.highlightAll();
            }
        }, 300);
    }
}

function expandAll() {
    qaData.forEach((_, index) => {
        const answer = document.getElementById(`answer-${index}`);
        const icon = document.getElementById(`icon-${index}`);
        
        if (answer && !answer.classList.contains('expanded')) {
            answer.classList.add('expanded');
            icon.classList.add('rotated');
            viewedQuestions.add(index);
        }
    });
    updateProgress();
    
    setTimeout(() => {
        if (typeof Prism !== 'undefined') {
            Prism.highlightAll();
        }
    }, 500);
}

function collapseAll() {
    qaData.forEach((_, index) => {
        const answer = document.getElementById(`answer-${index}`);
        const icon = document.getElementById(`icon-${index}`);
        
        if (answer && answer.classList.contains('expanded')) {
            answer.classList.remove('expanded');
            icon.classList.remove('rotated');
        }
    });
}

function showRandomQuestion() {
    if (qaData.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * qaData.length);
    const card = document.querySelector(`.qa-card:nth-child(${randomIndex + 1})`);
    
    if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Highlight the card
        card.style.borderColor = 'var(--accent)';
        card.style.boxShadow = '0 0 30px rgba(245, 158, 11, 0.3)';
        
        setTimeout(() => {
            card.style.borderColor = 'var(--border)';
            card.style.boxShadow = 'none';
        }, 2000);
        
        // Auto-expand if not already expanded
        const answer = document.getElementById(`answer-${randomIndex}`);
        if (!answer.classList.contains('expanded')) {
            toggleAnswer(randomIndex);
        }
    }
} 