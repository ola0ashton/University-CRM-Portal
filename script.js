// // Switching Screen functionality (Authentication Logic Mockup)
// function handleLogin(e) {
//     e.preventDefault();
//     document.getElementById('loginSection').classList.add('hidden');
//     document.getElementById('crmDashboard').classList.remove('hidden');
// }

// function handleLogout() {
//     if(confirm("Exit the University Partner CRM?")) {
//         document.getElementById('crmDashboard').classList.add('hidden');
//         document.getElementById('loginSection').classList.remove('hidden');
//     }
// }

// // Side-Nav View Switching
// document.querySelectorAll('.nav-link').forEach(link => {
//     link.addEventListener('click', (e) => {
//         e.preventDefault();
        
//         // UI State update
//         document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
//         link.classList.add('active');

//         // Toggle Content Sections
//         const targetView = link.getAttribute('data-view');
//         document.querySelectorAll('.view').forEach(view => {
//             view.classList.add('hidden');
//         });
        
//         if(targetView === 'dashboard') document.getElementById('view-dashboard').classList.remove('hidden');
//         if(targetView === 'application') document.getElementById('view-application').classList.remove('hidden');
//         // 'students' would point to another view or refresh dashboard list
//     });
// });
// Toggle Notification Panel
const notifBtn = document.getElementById('notifTrigger');
const notifPanel = document.getElementById('notifPanel');

if(notifBtn) {
    notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('hidden');
    });
}

// Close panel when clicking elsewhere
window.onclick = function() {
    if (notifPanel && !notifPanel.classList.contains('hidden')) {
        notifPanel.classList.add('hidden');
    }
}

// --- Rest of your switching code ---
function handleLogin(e) {
    e.preventDefault();
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('crmDashboard').classList.remove('hidden');
}

function handleLogout() {
    if(confirm("Exit the Unipact CRM?")) {
        window.location.reload(); 
    }
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const targetView = link.getAttribute('data-view');
        document.querySelectorAll('.view').forEach(view => view.classList.add('hidden'));
        if(document.getElementById(`view-${targetView}`)) {
            document.getElementById(`view-${targetView}`).classList.remove('hidden');
        }
    });
});