// Theme toggle: light and dark mode
// This part runs right away (the script is loaded in the <head>),
// so the saved theme is applied before the page appears.
var root = document.documentElement;
root.classList.add('js');   // lets the CSS show the toggle button

var saved = null;
try {
    saved = localStorage.getItem('theme');
} catch (error) {
    // Storage can be blocked, so ignore the error and move on
}

// Use the saved choice if there is one, otherwise follow the device setting
var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
var theme = saved || (prefersDark ? 'dark' : 'light');
root.setAttribute('data-theme', theme);

// This part waits until the page has loaded so the button exists
document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme-toggle');
    if (!button) {
        return;
    }
    var label = button.querySelector('.toggle-text');

    // Show the active mode in the label, and describe the action for screen readers
    function updateButton(mode) {
        if (mode === 'dark') {
            label.textContent = 'Dark Mode';
            button.setAttribute('aria-label', 'Dark mode is on. Switch to light mode.');
        } else {
            label.textContent = 'Light Mode';
            button.setAttribute('aria-label', 'Light mode is on. Switch to dark mode.');
        }
    }

    updateButton(root.getAttribute('data-theme'));

    button.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        updateButton(next);
        try {
            localStorage.setItem('theme', next);
        } catch (error) {
            // Ignore: the theme still changes, it just won't be remembered
        }
    });
});
