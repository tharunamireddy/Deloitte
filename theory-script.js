// Theory Page JavaScript

// Mark theory topic as complete
function markTopicComplete(topicId) {
    const topic = document.querySelector(`[data-topic-id="${topicId}"]`);
    if (topic) {
        topic.classList.toggle('completed');
        
        // Update localStorage
        let completedTopics = JSON.parse(localStorage.getItem('completedTheoryTopics') || '[]');
        
        if (topic.classList.contains('completed')) {
            if (!completedTopics.includes(topicId)) {
                completedTopics.push(topicId);
            }
        } else {
            completedTopics = completedTopics.filter(id => id !== topicId);
        }
        
        localStorage.setItem('completedTheoryTopics', JSON.stringify(completedTopics));
        updateTheoryProgressCount();
    }
}

// Update progress count
function updateTheoryProgressCount() {
    const completedTopics = JSON.parse(localStorage.getItem('completedTheoryTopics') || '[]');
    localStorage.setItem('theoryProgress', completedTopics.length);
}

// Load completed topics on page load
document.addEventListener('DOMContentLoaded', function() {
    const completedTopics = JSON.parse(localStorage.getItem('completedTheoryTopics') || '[]');
    
    completedTopics.forEach(topicId => {
        const topic = document.querySelector(`[data-topic-id="${topicId}"]`);
        if (topic) {
            topic.classList.add('completed');
        }
    });

    // Smooth scroll for topic navigation
    document.querySelectorAll('.topic-nav-item').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Expand all topics
function expandAllTopics() {
    const topics = document.querySelectorAll('.theory-topic');
    topics.forEach(topic => {
        topic.classList.add('expanded');
    });
}

// Collapse all topics
function collapseAllTopics() {
    const topics = document.querySelectorAll('.theory-topic');
    topics.forEach(topic => {
        topic.classList.remove('expanded');
    });
}

// Print theory notes
function printTheoryNotes() {
    window.print();
}

// Export progress
function exportTheoryProgress() {
    const completedTopics = JSON.parse(localStorage.getItem('completedTheoryTopics') || '[]');
    const topics = document.querySelectorAll('.theory-topic');
    
    let content = "Completed Theory Topics\n\n";
    
    topics.forEach(topic => {
        const topicId = topic.dataset.topicId;
        if (completedTopics.includes(topicId)) {
            const title = topic.querySelector('h2').textContent;
            content += `✓ ${title}\n`;
        }
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'theory-progress.txt';
    link.click();
}

// Search functionality
function searchTheory(query) {
    const topics = document.querySelectorAll('.theory-topic');
    const searchQuery = query.toLowerCase();
    
    topics.forEach(topic => {
        const content = topic.textContent.toLowerCase();
        if (content.includes(searchQuery)) {
            topic.style.display = 'block';
        } else {
            topic.style.display = 'none';
        }
    });
}