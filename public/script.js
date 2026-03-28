let subjects = [];

const subjectForm = document.getElementById('attendance-form');
const subjectsContainer = document.getElementById('subjects-container');
const calculateBtn = document.getElementById('calculate-btn');
const resultSection = document.getElementById('result-section');
const resultsContainer = document.getElementById('results-container');

// Event listener for adding subjects
subjectForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('subject-name').value;
    const total = Number(document.getElementById('total-classes').value);
    const attended = Number(document.getElementById('attended-classes').value);

    if (attended > total) {
        alert('Attended classes cannot be more than total classes!');
        return;
    }

    const subject = { id: Date.now(), name, total, attended };
    subjects.push(subject);
    
    renderSubjects();
    subjectForm.reset();
});

// Function to render subjects
const renderSubjects = () => {
    subjectsContainer.innerHTML = '';
    
    subjects.forEach(subject => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.innerHTML = `
            <h3>${subject.name}</h3>
            <p>Total Classes: ${subject.total}</p>
            <p>Attended Classes: ${subject.attended}</p>
            <button class="delete-btn" onclick="deleteSubject(${subject.id})">Delete</button>
        `;
        subjectsContainer.appendChild(card);
    });
};

// Function to delete subject
window.deleteSubject = (id) => {
    subjects = subjects.filter(s => s.id !== id);
    renderSubjects();
};

// Event listener for calculation
calculateBtn.addEventListener('click', async () => {
    if (subjects.length === 0) {
        alert('Please add at least one subject!');
        return;
    }

    try {
        const response = await fetch('/api/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ subjects })
        });

        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        const data = await response.json();
        renderResults(data);
        resultSection.classList.remove('hidden');
        resultSection.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Error:', error);
        alert('Something went wrong. Please try again later.');
    }
});

// Function to render results
const renderResults = (data) => {
    resultsContainer.innerHTML = '';

    data.forEach(result => {
        const card = document.createElement('div');
        card.className = 'result-card';
        
        let statusClass = '';
        if (result.status === 'Safe') statusClass = 'status-safe';
        else if (result.status === 'Average') statusClass = 'status-average';
        else statusClass = 'status-low';

        let actionHtml = '';
        if (result.percentage < 75) {
            actionHtml = `
                <div class="required-info">
                    You need to attend <strong class="required-count">${result.required}</strong> more classes to reach 75% attendance.
                </div>
            `;
        } else {
            actionHtml = `
                <div class="bunk-info">
                    You can skip up to <strong class="bunk-count">${result.bunk}</strong> classes while staying above 75%.
                </div>
            `;
        }

        card.innerHTML = `
            <h3>${result.name}</h3>
            <div class="percentage">${result.percentage}%</div>
            <div class="status-badge ${statusClass}">${result.status}</div>
            ${actionHtml}
        `;
        resultsContainer.appendChild(card);
    });
};
