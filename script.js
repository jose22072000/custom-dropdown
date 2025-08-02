document.addEventListener('DOMContentLoaded', function() {
    const dropdown = document.getElementById('myDropdown');
    const selectedText = dropdown.querySelector('.dropdown-text');
    const dropdownOptions = dropdown.querySelector('.dropdown-options');
    const options = dropdown.querySelectorAll('.dropdown-option');
    
    // Toggle dropdown on click
    dropdown.querySelector('.dropdown-selected').addEventListener('click', function(e) {
        dropdown.classList.toggle('open');
        e.stopPropagation();
    });
    
    // Select option
    options.forEach(option => {
        option.addEventListener('click', function() {
            // Update selected text
            selectedText.textContent = this.textContent;
            
            // Update selected option
            options.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            // Close dropdown
            dropdown.classList.remove('open');
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('open');
        }
    });
});