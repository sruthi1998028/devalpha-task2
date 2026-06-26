// Global functions attached to window to ensure HTML onclick works
window.updateProgress = function() {
    let bar = document.getElementById('progress');
    let width = parseInt(bar.style.width) || 45;
    width = Math.min(width + 10, 100);
    bar.style.width = width + '%';
};

window.fetchActivities = async function() {
    const feed = document.getElementById('activityFeed');
    feed.innerHTML = "<li>Loading...</li>";
    await new Promise(r => setTimeout(r, 800));
    feed.innerHTML = "<li>System initialized</li><li>UI Components updated</li><li>API Connected</li>";
};

window.submitFeedback = function() {
    let text = document.getElementById('feedbackText').value;
    if (text.length < 10) return alert("Min 10 characters required!");
    alert("Feedback Submitted!");
    document.getElementById('modal').style.display = 'none';
};

// Listeners for elements not using onclick
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('themeToggle').onclick = () => {
        document.body.classList.toggle('dark');
    };
    document.getElementById('openModal').onclick = () => {
        document.getElementById('modal').style.display = 'block';
    };
    document.querySelector('.close').onclick = () => {
        document.getElementById('modal').style.display = 'none';
    };
});