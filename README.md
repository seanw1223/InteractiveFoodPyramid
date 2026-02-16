# Interactive Food Pyramid 🍽️

An interactive food pyramid built using **HTML, CSS, and Vanilla JavaScript**.

This project allows users to track daily food servings across six pyramid levels using simple +/− controls, view recommended ranges, and see a live summary with progress feedback. All data is stored locally in the browser — no backend required.

---

## ✨ Features

- **Six food pyramid tiers**
  - Increment and decrement controls for each tier
- **Interactive interface**
  - Hover effects
  - Clickable tiers with expandable guidance
- **Live summary panel**
  - Total servings counter
  - Progress bar toward a daily goal
  - Tier-by-tier breakdown
- **Recommended serving ranges**
  - Each tier dynamically reports **LOW / OK / HIGH**
- **Persistent state**
  - Counts and theme saved using `localStorage`
- **Dark / light mode toggle**
- **Reset functionality**
- **Responsive design**
  - Works on desktop and mobile
- **Keyboard-accessible controls**

---

## 🧠 How It Works

1. Each tier represents a food group in the pyramid.
2. Use the **+ / −** buttons to adjust the number of servings.
3. Click on a tier to expand details and view guidance.
4. The summary panel updates instantly:
   - Total servings
   - Progress toward the daily goal
5. Your data is saved automatically in your browser.
6. Toggle dark mode or reset the pyramid at any time.

---

## 📸 Screenshot

![Interactive Food Pyramid Screenshot](screenshot/FoodPyramid.png)

---

## ▶️ Running the Project (Live Server)

This project is designed to be run using **VS Code Live Server**.

### Step-by-step instructions

1. Open the project folder in **Visual Studio Code**
2. Install the **Live Server** extension:
   - Go to **Extensions**
   - Search for **Live Server**
   - Click **Install**
3. Open `index.html`
4. Right-click anywhere inside the editor
5. Select **Open with Live Server**

The project will open in your browser and automatically refresh when you save changes.

### Alternative (Optional)

You can also run the project by double-clicking `index.html` and opening it in a browser, but **Live Server is recommended** for development.

---

## ⚙️ Customization

All configuration is handled inside `script.js`.

You can modify:
- Food group names and descriptions
- Recommended serving ranges (`recMin` / `recMax`)
- Example foods shown for each tier
- The daily serving goal (`GOAL_TOTAL`)

No frameworks or backend services are required.

---

## 🛠 Technologies Used

- **HTML5**
- **CSS3**
  - Flexbox
  - Transitions
  - Responsive layout
- **Vanilla JavaScript**
  - DOM manipulation
  - Browser storage using `localStorage`

---

## 📄 License

This project is licensed under the **MIT License**.  
See the LICENSE file for details.

---

## ℹ️ Notes

This is a front-end only project intended for:
- Educational use
- Coursework or assignments
- Portfolio projects

No personal data is collected or transmitted.  
All data is stored locally in the user's browser.
