// Coding Page Specific JavaScript

// Toggle solution visibility
function toggleSolution(problemId) {
    const solution = document.getElementById('solution-' + problemId);
    if (solution) {
        solution.classList.toggle('hidden');
    }
}

// Mark problem as complete
function markComplete(problemId) {
    const card = document.querySelector(`[data-id="${problemId}"]`);
    if (card) {
        card.classList.toggle('completed');
        
        // Update localStorage
        let completedProblems = JSON.parse(localStorage.getItem('completedProblems') || '[]');
        
        if (card.classList.contains('completed')) {
            if (!completedProblems.includes(problemId)) {
                completedProblems.push(problemId);
            }
        } else {
            completedProblems = completedProblems.filter(id => id !== problemId);
        }
        
        localStorage.setItem('completedProblems', JSON.stringify(completedProblems));
        updateProgressCount();
    }
}

// Filter problems by category
function filterProblems(category) {
    const problems = document.querySelectorAll('.problem-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter problems
    problems.forEach(problem => {
        if (category === 'all' || problem.dataset.category === category) {
            problem.style.display = 'block';
        } else {
            problem.style.display = 'none';
        }
    });
}

// Update progress count
function updateProgressCount() {
    const completedProblems = JSON.parse(localStorage.getItem('completedProblems') || '[]');
    localStorage.setItem('codingProgress', completedProblems.length);
}

// Load completed problems on page load
document.addEventListener('DOMContentLoaded', function() {
    const completedProblems = JSON.parse(localStorage.getItem('completedProblems') || '[]');
    
    completedProblems.forEach(problemId => {
        const card = document.querySelector(`[data-id="${problemId}"]`);
        if (card) {
            card.classList.add('completed');
        }
    });
});

// Copy code to clipboard
function copyCode(codeId) {
    const codeElement = document.getElementById(codeId);
    if (codeElement) {
        const code = codeElement.textContent;
        navigator.clipboard.writeText(code).then(function() {
            // Show success message
            const btn = event.target;
            const originalText = btn.textContent;
            btn.textContent = 'Copied!';
            setTimeout(() => {
                btn.textContent = originalText;
            }, 2000);
        });
    }
}

// Search problems
function searchProblems(query) {
    const problems = document.querySelectorAll('.problem-card');
    const searchQuery = query.toLowerCase();
    
    problems.forEach(problem => {
        const text = problem.textContent.toLowerCase();
        if (text.includes(searchQuery)) {
            problem.style.display = 'block';
        } else {
            problem.style.display = 'none';
        }
    });
}

// Sort problems
function sortProblems(sortBy) {
    const container = document.querySelector('.section .container');
    const problems = Array.from(document.querySelectorAll('.problem-card'));
    
    problems.sort((a, b) => {
        if (sortBy === 'difficulty') {
            const difficultyOrder = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
            const diffA = a.querySelector('.tag:nth-child(2)').textContent;
            const diffB = b.querySelector('.tag:nth-child(2)').textContent;
            return difficultyOrder[diffA] - difficultyOrder[diffB];
        } else if (sortBy === 'title') {
            const titleA = a.querySelector('.problem-title').textContent;
            const titleB = b.querySelector('.problem-title').textContent;
            return titleA.localeCompare(titleB);
        }
    });
    
    problems.forEach(problem => container.appendChild(problem));
}