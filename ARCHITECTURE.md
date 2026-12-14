# Portfolio Architecture

## 1. Overview

This project is a personal portfolio website built with HTML, CSS, and vanilla JavaScript. It is hosted using GitHub Pages and presents my background, projects, technical skills, and leadership experience.

The website also includes interactive accessibility features, including a Braille viewing mode, dark mode, and text-to-speech functionality.

## 2. Project Structure

```text
PERSONAL PORTFOLIO/
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
├── tests/
│   ├── script.test.js
│   └── dom.test.js
└── ARCHITECTURE.md
```

- `index.html`: Defines the website's content and page structure.
- `style.css`: Controls layout, typography, responsive styling, and visual themes.
- `script.js`: Implements interactive features and accessibility functionality.
- `tests/`: Contains automated tests for translation logic and website interactions.
- `package.json`: Defines project scripts and development dependencies.

## 3. Core Functionality

### Dark Mode

The theme toggle adds or removes the `dark-mode` class on the document body. CSS uses this class to update the website's appearance.

### Braille Viewing Mode

The Braille feature converts supported English characters into Unicode Braille patterns.

The translation process:
1. Stores the original HTML content of eligible elements.
2. Detects when the user activates Braille mode.
3. Converts supported characters using a character-to-Braille mapping.
4. Updates the displayed content.
5. Restores the original HTML when the user returns to English mode.

The original content is preserved so users can switch between viewing modes without permanently changing the page.

### Text-to-Speech

The text-to-speech feature uses the browser's Web Speech API to read selected text or the page's content aloud. Longer content is divided into smaller chunks for sequential playback.

### Leadership Accordion

The leadership section uses JavaScript event listeners to expand and collapse individual entries. Opening one entry closes any previously expanded entry.

### Live Age Display

JavaScript calculates age from a stored birth date and periodically updates the displayed value.

## 4. Testing and Quality Assurance

The project uses Node.js's built-in test runner and JSDOM.

Run the automated test suite with:

```bash
npm test
```

The tests cover:
- Dark mode interactions.
- Braille mode activation and deactivation.
- Braille translation and restoration.
- Leadership accordion behavior.
- Character translation for letters, numbers, punctuation, spaces, and unsupported characters.

## 5. Design Principles

The website follows several design principles:

- **Accessibility:** Provides alternative ways to interact with and experience website content.
- **Progressive enhancement:** Core content remains available independently of interactive features.
- **Maintainability:** Separates content, styling, and behavior into distinct files.
- **Responsive design:** Supports different screen sizes and devices.
- **User control:** Allows visitors to change visual themes and reading modes.