
# Madrid Explorer

## Project Overview

Madrid Explorer is a responsive city guide website designed
to help tourists discover Madrid, the capital city of Spain.

The website was developed for the CPU4104-20C Web Development
module using HTML, CSS and JavaScript.

## Technologies Used

- HTML5
- CSS3
- JavaScript (DOM Manipulation)
- Local Storage
- Visual Studio Code
- Live Server
- Lighthouse

No external frameworks, libraries or backend technologies
were used.

## Website Pages

- Home - Introduction to Madrid and featured attractions.
- Attractions - Six popular tourist attractions.
- About Madrid - Information about history, culture and lifestyle.
- My Places - View and manage favourite attractions.
- Contact - Contact form with JavaScript validation.

## Main Features

- Responsive desktop, tablet and mobile layouts.
- Search attractions by name or keyword.
- Filter attractions by category.
- Show and hide additional attraction details.
- Add and remove favourite attractions.
- Dynamically updated favourites counter.
- Save favourites using browser localStorage.
- Contact form validation.

## Project Structure

    Madrid-Explorer/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── media/
    ├── pages/
    │   ├── index.html
    │   ├── attractions.html
    │   ├── favourites.html
    │   ├── about.html
    │   └── contact.html
    ├── evidence/
    └── README.md

## How to Run the Website

1. Download the project files from GitHub.
2. Extract the ZIP file if necessary.
3. Open the Madrid-Explorer folder in Visual Studio Code.
4. Install the Live Server extension.
5. Open pages/index.html.
6. Right-click and select Open with Live Server.
7. Explore the website using the navigation menu.

## Responsive Design

The website uses CSS Flexbox, Grid and media queries
to adapt its layout to different screen sizes.

All five pages were manually tested on desktop,
tablet and mobile screen sizes.
The website includes a responsive hamburger navigation menu for mobile and tablet devices with screen widths of 900px or less. JavaScript is used to open and close the menu, while CSS media queries control its appearance. The menu also supports keyboard navigation and uses ARIA attributes to improve accessibility.

## Accessibility

The website includes:

- Semantic HTML elements.
- Alternative text for meaningful images.
- Labels for form fields.
- Visible keyboard focus indicators.
- Skip to main content links.
- Consistent navigation.

Two accessibility improvements were implemented
following the initial Lighthouse audit:

1. Visible keyboard focus indicators.
2. Skip to main content navigation links.

The accessibility score remained at 100 after
these improvements.

## Performance Optimisation

The initial Lighthouse audit identified large image files
as a performance issue.

Six attraction photographs were resized and converted
from JPG to WebP format to reduce file sizes and
improve loading performance.

## Lighthouse Results

Desktop audit of the Attractions page:

| Category | Before | After |
|----------|--------|-------|
| Performance | 87 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |

The performance score improved by 13 points.

Lighthouse screenshots are available in the evidence folder.

## Limitations

The website is a front-end application.
The contact form validates user input but does not
send real emails.

Favourite attractions are stored locally in the
user's browser.

## Conclusion

Madrid Explorer demonstrates the use of HTML, CSS
and JavaScript to create an interactive, responsive
and accessible city guide website.

The project helped develop practical skills in
web design, DOM manipulation, responsive layouts,
accessibility testing and performance optimisation.

## Module Information

- Module: Web Development
- Module Code: CPU4104-20C
- Assessment: Summative Assessment (S1)
- Year: 2026

## Image Sources and Credits

The photographs used in Madrid Explorer are used
for educational purposes.

- Madrid city photograph: [https://a.cdn-hotels.com/gdcs/production38/d228/2da6cce7-0d4c-4086-9e40-da25752c9853.jpg]
- Royal Palace: [https://images.unsplash.com/photo-1598470354548-901654a0c52b?q=80&w=1278&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D]
- Prado Museum: [https://wheatlesswanderlust.com/wp-content/uploads/2024/12/The-Prado-Museum-in-Madrid-edited-1536x1024.jpg]
- Retiro Park: [https://images.unsplash.com/photo-1747873026033-c6f28056c68c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D]
- Plaza Mayor: [https://tse4.mm.bing.net/th/id/OIP.T8IeQE-Erfd2vJd2Qbo68gHaEH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3]
- Gran Via: [https://wallpapers.com/images/hd/madrid-gran-via-hdr-0nl8k6v89e7po04c.jpg]
- Santiago Bernabeu Stadium: [https://wallpapercave.com/wp/wp10137254.jpg]

The original photographs were resized and converted
to WebP where appropriate for website optimisation.

## AI Assistance Acknowledgement

## AI Assistance Acknowledgement

OpenAI ChatGPT was used to assist in shaping the website's design, structure and functionality, including code generation, refinement and technical problem-solving.

It also supported the exploration of accessibility practices, responsive design and performance optimisation.

The website was implemented, reviewed and manually tested in Visual Studio Code to ensure that its functionality met the project requirements.

## Live Website

The Madrid Explorer website is hosted using GitHub Pages.

https://gbs-web-development-jun-25-cohort.github.io/Madrid-Explorer/