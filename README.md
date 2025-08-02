# Custom Dropdown Component

A lightweight, customizable dropdown menu component built with vanilla JavaScript, HTML, and CSS.

## Features

- Clean, modern design with smooth animations
- Multiple states: default (placeholder), open, and selected
- Keyboard accessible
- Closes when clicking outside the dropdown
- Visual indication of selected item
- Fully customizable through CSS

## Preview

The dropdown has three main states:
1. **Default state** - Shows placeholder text "Select an Item"
2. **Open state** - Displays all available options
3. **Selected state** - Shows the currently selected item

## Usage

### HTML Structure

```html
<div class="custom-dropdown" id="myDropdown">
    <div class="dropdown-selected">
        <span class="dropdown-text">Select an Item</span>
        <span class="dropdown-arrow">&#9662;</span>
    </div>
    <div class="dropdown-options">
        <div class="dropdown-option" data-value="1">First Item</div>
        <div class="dropdown-option" data-value="2">Second Item</div>
        <div class="dropdown-option" data-value="3">Third Item</div>
        <div class="dropdown-option" data-value="4">Fourth Item</div>
        <div class="dropdown-option" data-value="5">Fifth Item</div>
    </div>
</div>
```

## URL PROJECT

https://roadmap.sh/projects/custom-dropdown