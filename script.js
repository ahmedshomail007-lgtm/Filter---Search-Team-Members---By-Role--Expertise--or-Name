// 1. Team Data with Professionally Curated Images
const teamMembers = [
    { 
        name: "Ayesha Khan", 
        role: "Developer", 
        skills: ["React", "Node.js", "MongoDB"], 
        image: "images/3fb479a6a4ebf6d60adeafbce14e2ab8.jpg" 
    },
    { 
        name: "Zain Ahmed", 
        role: "Designer", 
        skills: ["Figma", "UI/UX", "Adobe XD"], 
        image: "images/0af9b5a7f60a67216e9537e1fb6ae43e.jpg" 
    },
    { 
        name: "Omar Ali", 
        role: "Developer", 
        skills: ["Python", "Django", "PostgreSQL"], 
        image: "images/01e6df92fa4e873aa3e06f4f633b405c.jpg" 
    },
    { 
        name: "Sara Sheikh", 
        role: "Manager", 
        skills: ["Agile", "Scrum", "Jira"], 
        image: "images/6bd0b98d45f8d9e8887165e7e4b38b18.jpg" 
    },
    { 
        name: "Bilal Malik", 
        role: "Developer", 
        skills: ["Flutter", "Dart", "Firebase"], 
        image: "images/677ac9f996c3c8b0c49dc01e12ee865e.jpg" 
    }
];

let currentFilter = 'all';
let searchQuery = '';

const teamGrid = document.getElementById('teamGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('noResults');

// 2. Render Function - FIXED: Added Image Support
function renderTeam(members) {
    teamGrid.innerHTML = '';
    
    if (members.length === 0) {
        noResults.classList.remove('hidden');
        return;
    }

    noResults.classList.add('hidden');
    
    members.forEach(member => {
        const card = `
            <div class="card">
                <div class="image-container">
                    <img src="${member.image}" alt="${member.name}" loading="lazy">
                </div>
                <span class="role">${member.role}</span>
                <h3>${member.name}</h3>
                <div class="skills">
                    ${member.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
        `;
        teamGrid.innerHTML += card;
    });
}

// 3. Combined Filter Logic
function applyFilters() {
    const filtered = teamMembers.filter(member => {
        const matchesSearch = member.name.toLowerCase().includes(searchQuery) || 
                             member.role.toLowerCase().includes(searchQuery) ||
                             member.skills.some(s => s.toLowerCase().includes(searchQuery));
        
        const matchesCategory = currentFilter === 'all' || member.role === currentFilter;
        
        return matchesSearch && matchesCategory;
    });
    
    renderTeam(filtered);
}

// 4. Event Listeners
function debounce(func, timeout = 300){
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
}

searchInput.addEventListener('input', debounce((e) => {
    searchQuery = e.target.value.toLowerCase();
    applyFilters();
}));

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update UI active state
        const activeBtn = document.querySelector('.filter-btn.active');
        if (activeBtn) activeBtn.classList.remove('active');
        btn.classList.add('active');
        
        // Update state and filter
        currentFilter = btn.getAttribute('data-role');
        applyFilters();
    });
});

// Reset Function
function resetFilters() {
    searchInput.value = '';
    searchQuery = '';
    currentFilter = 'all';
    // Trigger click on 'All' button to reset UI and state properly
    const allBtn = document.querySelector('.filter-btn[data-role="all"]');
    if (allBtn) allBtn.click();
}

// Initial Render
renderTeam(teamMembers);