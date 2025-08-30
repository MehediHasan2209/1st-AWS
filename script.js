// ----- LOGIN LOGIC -----
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Demo login credentials
  if (username === 'admin' && password === 'admin123') {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainSystem').style.display = 'block';
    showSection('jobPosting'); // Show default section
    loginForm.reset(); // Clear login fields
  } else {
    alert('Invalid username or password');
  }
});

// ----- NAVIGATION -----
function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
}

// ----- JOB POSTING -----
const jobForm = document.getElementById('jobForm');
const jobList = document.getElementById('jobList');

jobForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const title = document.getElementById('jobTitle').value;
  const dept = document.getElementById('jobDept').value;
  const desc = document.getElementById('jobDesc').value;

  const li = document.createElement('li');
  li.innerHTML = `<span>${title} (${dept})</span>
                  <button onclick="alert('Job Details: ${desc}')">View</button>`;
  jobList.appendChild(li);

  jobForm.reset();
});

// ----- CANDIDATE DASHBOARD -----
const candidateList = document.getElementById('candidateList');

// Demo candidates
const candidates = [
  { name: 'Alice', resume: 'https://example.com/resume1.pdf' },
  { name: 'Bob', resume: 'https://example.com/resume2.pdf' },
  { name: 'Charlie', resume: 'https://example.com/resume3.pdf' },
];

candidates.forEach(c => {
  const li = document.createElement('li');
  li.innerHTML = `<span>${c.name}</span>
                  <button onclick="viewResume('${c.resume}')">View Resume</button>`;
  candidateList.appendChild(li);
});

// ----- RESUME MODAL -----
function viewResume(url) {
  document.getElementById('resumeFrame').src = url;
  document.getElementById('resumeModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('resumeModal').style.display = 'none';
  document.getElementById('resumeFrame').src = '';
}

// Close modal if clicking outside content
window.onclick = function (event) {
  const modal = document.getElementById('resumeModal');
  if (event.target === modal) {
    closeModal();
  }
};

// ----- INTERVIEW SCHEDULER -----
const interviewForm = document.getElementById('interviewForm');
const interviewList = document.getElementById('interviewList');

interviewForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('candidateName').value;
  const date = document.getElementById('interviewDate').value;

  const li = document.createElement('li');
  li.textContent = `${name} - ${new Date(date).toLocaleString()}`;
  interviewList.appendChild(li);

  interviewForm.reset();
});

// ----- LOGOUT -----
function logout() {
  document.getElementById('mainSystem').style.display = 'none';
  document.getElementById('loginPage').style.display = 'flex';
  loginForm.reset();
}

// ----- ANALYTICS CHART -----
const ctx = document.getElementById('funnelChart').getContext('2d');
const funnelChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Applied', 'Screened', 'Interviewed', 'Offered', 'Hired'],
    datasets: [
      {
        label: 'Candidates',
        data: [100, 70, 50, 30, 20],
        backgroundColor: [
          '#64ffda',
          '#ff6b6b',
          '#ffd93d',
          '#6b5b95',
          '#ff8c42',
        ],
      },
    ],
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { beginAtZero: true },
      y: { ticks: { color: '#e6f1ff', font: { size: 14 } } },
    },
  },
});
