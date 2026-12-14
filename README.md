# Grace Ndlovu | Personal Portfolio

A personal portfolio website showcasing my academic background, technical projects, professional experience, leadership, and interests.

Built with HTML, CSS, and JavaScript, the website combines a responsive design with interactive features, including dark mode, a custom Braille View, and text-to-speech functionality.

## Overview

I am a Computer Science and Mathematics (Statistics) student at Pomona College interested in software development, data analysis, artificial intelligence, and quantitative problem solving.

I built this portfolio as a central place to document my work, share projects, and explore how technology can create more accessible and engaging user experiences.

**Live Website:** [View Portfolio](https://sunlitstorm.github.io/Grace-Sibusiso-Ndlovu-Personal-Portfolio/)

## Features

### Interactive Experience
- Responsive layouts for desktop and mobile screens.
- Light and dark mode switching.
- Interactive project and experience sections.
- Expandable leadership experience cards.
- Subtle animations and interactive visual elements.

### Accessibility
- **Braille View:** Converts displayed English text into Unicode Braille characters using a custom JavaScript translation map.
- **Text-to-Speech:** Uses the browser's Web Speech API to read selected text or page content aloud.
- Accessibility-focused design inspired by my Braille Text Analysis project.

### Portfolio Content
- Academic background and technical skills.
- Software development and independent projects.
- Internship and professional experience.
- Leadership, extracurricular involvement, and interests.
- Links to GitHub, LinkedIn, and my resume.

## Technical Implementation

### Braille Translation

The Braille View feature uses a JavaScript character mapping system to convert English letters, numbers, and supported punctuation into Unicode Braille characters.

The implementation:
1. Identifies eligible text elements in the page.
2. Locates text nodes within those elements.
3. Converts supported characters using a custom Braille mapping.
4. Preserves the original HTML content so users can switch back to English.

### Theme Switching

The light and dark themes are controlled through JavaScript by toggling a CSS class on the document body. CSS variables and theme-specific styles control the visual appearance.

### Text-to-Speech

The website uses the browser's built-in Web Speech API to read selected text or page content. Longer content is separated into smaller chunks to support sequential speech playback.

### Interactive Components

JavaScript handles interactive elements such as the leadership accordion, allowing users to expand and collapse individual experience entries.

## Projects Featured

### USAP Alumni Website
A full-stack web development project designed to strengthen connections between alumni and current students through account management, authentication, and profile features.

### NextBite
A data-driven food waste reduction initiative combining sensor data, Python-based processing, and public-facing visualizations to encourage sustainability and reduce post-consumer food waste.

### Braille Text Analysis
A Braille translation and visualization system that converts English text into Braille representations using Unicode Braille characters and visual dot rendering. This project inspired the Braille View feature in this portfolio.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Browser APIs | Web Speech API, DOM API |
| Testing | Node.js Test Runner, JSDOM |
| Development Tools | Git, GitHub, VS Code, npm |
| Deployment | GitHub Pages |

## Running Locally

The portfolio is a static website and does not require a backend or build process.

### 1. Clone the repository

```bash
git clone https://github.com/sunlitstorm/Grace-Sibusiso-Ndlovu-Personal-Portfolio.git
```

### 2. Navigate into the project directory

```bash
cd Grace-Sibusiso-Ndlovu-Personal-Portfolio
```

### 3. Start a local development server

Using Python:

```bash
python3 -m http.server 8000
```

### 4. Open the website

Visit:

```text
http://localhost:8000
```

Alternatively, open `index.html` directly in your browser.

## Testing and Quality Assurance

The project uses Node.js's built-in test runner and JSDOM to test JavaScript functionality and browser interactions.

### Run the test suite

Install the development dependencies:

```bash
npm install
```

Run all automated tests:

```bash
npm test
```

The test suite currently covers:
- Dark mode activation and deactivation.
- Braille mode activation and deactivation.
- Braille translation and restoration of original content.
- Leadership accordion interactions.
- Lowercase and uppercase letter translation.
- Number and punctuation translation.
- Space preservation and unsupported characters.

The current test suite contains 10 passing tests.

## Project Structure

```text
Grace-Sibusiso-Ndlovu-Personal-Portfolio/
│
├── index.html
├── style.css
├── script.js
├── images/
├── tests/
│   ├── script.test.js
│   └── dom.test.js
├── package.json
├── package-lock.json
├── ARCHITECTURE.md
├── Grace-Sibusiso_Ndlovu_Resume_LaTex.pdf
└── README.md
```

For a more detailed explanation of the website's components, interactions, and implementation decisions, see [ARCHITECTURE.md](ARCHITECTURE.md).

## Future Improvements

- Add project screenshots and visual case studies.
- Expand project pages with technical breakdowns and implementation details.
- Set up GitHub Actions for automated quality checks.
- Improve accessibility and keyboard navigation.
- Explore a backend-powered contact form.

## Why I Built This

I wanted a space that does more than display projects. I wanted the website to reflect how I approach technology: through software development, data analysis, accessibility, and community impact.

The Braille View feature is particularly meaningful because it brings an idea from one of my accessibility-focused projects into a different context. It demonstrates how a technical concept can become part of an everyday user experience.

## Author

**Grace Sibusiso Ndlovu**

Computer Science and Mathematics (Statistics)  
Pomona College

- GitHub: [@sunlitstorm](https://github.com/sunlitstorm)
- LinkedIn: [Grace Sibusiso Ndlovu](https://www.linkedin.com/in/grace-sibusiso-ndlovu-08a527267)