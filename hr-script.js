// HR Questions Page JavaScript

// Toggle answer visibility
function toggleAnswer(questionId) {
    const answer = document.getElementById('answer-' + questionId);
    if (answer) {
        answer.classList.toggle('hidden');
    }
}

// Mark HR question as prepared
function markHRPrepared(questionId) {
    const card = document.querySelector(`[data-id="${questionId}"]`);
    if (card) {
        card.classList.toggle('prepared');
        
        // Update localStorage
        let preparedQuestions = JSON.parse(localStorage.getItem('preparedHRQuestions') || '[]');
        
        if (card.classList.contains('prepared')) {
            if (!preparedQuestions.includes(questionId)) {
                preparedQuestions.push(questionId);
            }
        } else {
            preparedQuestions = preparedQuestions.filter(id => id !== questionId);
        }
        
        localStorage.setItem('preparedHRQuestions', JSON.stringify(preparedQuestions));
        updateHRProgressCount();
    }
}

// Update progress count
function updateHRProgressCount() {
    const preparedQuestions = JSON.parse(localStorage.getItem('preparedHRQuestions') || '[]');
    localStorage.setItem('hrProgress', preparedQuestions.length);
}

// Load prepared questions on page load
document.addEventListener('DOMContentLoaded', function() {
    const preparedQuestions = JSON.parse(localStorage.getItem('preparedHRQuestions') || '[]');
    
    preparedQuestions.forEach(questionId => {
        const card = document.querySelector(`[data-id="${questionId}"]`);
        if (card) {
            card.classList.add('prepared');
        }
    });
});

// Expand all answers
function expandAllAnswers() {
    const answers = document.querySelectorAll('.answer');
    answers.forEach(answer => {
        answer.classList.remove('hidden');
    });
}

// Collapse all answers
function collapseAllAnswers() {
    const answers = document.querySelectorAll('.answer');
    answers.forEach(answer => {
        answer.classList.add('hidden');
    });
}

// Print preparation notes
function printNotes() {
    window.print();
}

// Export prepared questions list
function exportPreparedQuestions() {
    const preparedQuestions = JSON.parse(localStorage.getItem('preparedHRQuestions') || '[]');
    const cards = document.querySelectorAll('.hr-question-card');
    
    let content = "My Prepared HR Questions\n\n";
    
    cards.forEach(card => {
        const questionId = card.dataset.id;
        if (preparedQuestions.includes(questionId)) {
            const title = card.querySelector('.question-title').textContent;
            content += `✓ ${title}\n`;
        }
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'prepared-hr-questions.txt';
    link.click();
}