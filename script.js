window.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

// Disable inspect element
document.onkeydown = function (e) {
    if (e.keyCode === 123) { // F12
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode === 73) { // Ctrl+Shift+I
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode === 67) { // Ctrl+Shift+C
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode === 74) { // Ctrl+Shift+J
        return false;
    }
};