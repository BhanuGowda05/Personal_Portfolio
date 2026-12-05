# Bhanushree G — Editorial Portfolio Web Application

A portfolio landing page and web application created for **Bhanushree G**, featuring an **exact design replica** of the editorial layout by **Giorgi Gelbakhiani** (the Tim Cook Dribbble concept) combined with the case study and process architecture of the **Ethan Cole** & **Drama Owns** portfolio designs.

---

## 🌟 Key Design & Architectural Highlights

### 1. Exact Giorgi Gelbakhiani Editorial Replica
- **Editorial Typography & Hierarchy**: High-contrast serif headlines paired with modern sans-serif body text and monospaced badge accents (`Playfair Display`, `Cinzel`, `Plus Jakarta Sans`, and `JetBrains Mono`).
- **Seamless Portrait Cutout**: Custom-refined cutout of Bhanushree G with transparent alpha masking, perfectly composited against the warm editorial cream background (`#f2f1ed`).
- **Interactive Portrait Switcher**: Toggle with 1 click between the **B&W Tim Cook Editorial Style** and **Full Studio Color**.
- **Hero Slider Controls**: Interactive `< previous` and `next >` slider controls with dynamic counter (`01`, `02`, `03`, `04`) and synchronized background watermarks (`BHANU`, `ENGINEER`, `DESIGN`, `SYSTEMS`). Supports keyboard arrow keys (`←` / `→`).
- **Iconic Bottom Navigation Box**: The signature solid dark `more ›` box smoothly guides visitors to featured works.
- **Horizontal Avatar Thumbnail Strip**: Interactive circular badges leading directly to featured projects and case studies.

### 2. Comprehensive Companion Sections
- **Impact Metrics Counter**: Highlights projects completed, architectural quality, experience, and dedication.
- **Featured Works & Case Studies**: Project cards with interactive category filters (*All*, *Web Apps*, *AI & Systems*, *UI/UX Design*) and detailed case study popups.
- **Design. Build. Elevate**: 3-pillar breakdown of engineering capabilities (Frontend Engineering, Backend & Cloud Systems, AI & Product Design).
- **Engineering Process**: 5-stage timeline (*Discover*, *Architecture*, *Design*, *Develop*, *Deliver*).
- **About Bhanushree G**: Professional profile featuring her portrait, location (Bengaluru, India), engineering education, and an interactive **Printable Resume/CV generator**.
- **Contact & Inquiry Hub**: Direct email, social links, and an interactive contact form with instant validation.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Instant search and navigation across all projects, skills, and actions.
- **Dual Theme Support**: 
  - **Light Mode**: Warm editorial cream palette (Giorgi Gelbakhiani style).
  - **Dark Mode**: Cinematic luxury monochrome (Drama Owns style).

---

## 🚀 How to Run & View

1. **Direct Browser Launch**:
   - Double-click `index.html` to open it in **Google Chrome**, **Microsoft Edge**, **Mozilla Firefox**, or **Safari**.
   - No build tools, package managers, or server installations are required! All assets, fonts, and scripts are self-contained and pre-bundled.

2. **Using VS Code Live Server**:
   - Right-click `index.html` inside VS Code and choose **"Open with Live Server"**.

3. **Using Node.js**:
   ```bash
   npx serve .
   ```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + K` or `Cmd + K` | Open Quick Search / Command Palette |
| `←` (Left Arrow) | Previous hero slide |
| `→` (Right Arrow) | Next hero slide |
| `Escape` | Close any open modal |

---

## 📁 File Structure

```
endingPage/
├── index.html        # Main HTML structure with semantic sections & modals
├── styles.css        # Editorial CSS styles, themes, and responsive design
├── app.js            # Interactive logic (slider, theme, modal, search, resume)
├── assets_data.js    # Pre-processed WebP Base64 cutouts (B&W & Studio Color)
├── photo.jpeg        # Original photo provided by Bhanushree G
└── README.md         # Project documentation
```

---

*Designed and engineered with care for Bhanushree G.*

