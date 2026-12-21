// StudyMaster Pro - Keyboard Shortcuts

// Initialize keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'e':
                e.preventDefault();
                if (typeof expandAll === 'function') expandAll();
                break;
            case 'c':
                e.preventDefault();
                if (typeof collapseAll === 'function') collapseAll();
                break;
            case 'r':
                e.preventDefault();
                if (typeof showRandomQuestion === 'function') showRandomQuestion();
                break;
            case 'f':
                e.preventDefault();
                if (typeof toggleSearch === 'function') toggleSearch();
                break;
        }
    }
}); 