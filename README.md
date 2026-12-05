# NeonCalc

NeonCalc is a compact, neon-green scientific calculator with a glossy dark interface. It runs in a web browser and keeps its markup, styling, and calculator logic together in a single `index.html` file.

![NeonCalc calculator preview](assets/calculator-preview.png)

## Features

- Addition, subtraction, multiplication, division, and parentheses
- Scientific functions: sine, cosine, tangent, square root, natural log, and log base 10
- Powers, square, reciprocal, percentage, factorial, and the constants π and e
- DEG/RAD angle modes
- Memory controls: MC, MR, M+, and M−
- Recent calculation history
- Keyboard support: number keys, operators, `Enter` to calculate, `Backspace` to delete, and `Esc` to clear
- Responsive layout with a neon-green theme

## Run locally

From the project folder in the VS Code terminal, start a local web server:

```powershell
py -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser. Keep the terminal open while using the app.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub Pages will publish the site at:

<https://krish-verma-29.github.io/calculator/>
