# Lottie Workshop

This is a tiny starter project for a workshop where you create a Lottie animation, drop it into a Next.js page, and customize the page around it.

## What Students Will Change

- `assets/lottie/hero.json` is the animation file. Replace it with your own exported Lottie JSON.
- `components/LottieHero.tsx` controls how the animation plays, loops, and sizes on the page.
- `app/page.tsx` controls the visible page text.
- `app/globals.css` controls the workshop colors.
- `app/layout.tsx` controls the browser tab title and description.

## 1. Set Up The Project

Clone or download the project, then open the folder in Cursor or VS Code.

Install the project once:

```bash
npm install
```

Start the local website:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 2. Add Your Lottie Animation

Export your animation as a `.json` Lottie file.

The easiest path is to keep the same filename:

1. Find your exported Lottie JSON file.
2. Rename it to `hero.json`.
3. Replace the existing file at `assets/lottie/hero.json`.
4. Save the file and check the browser. The page should update automatically.

If you want to use a different filename, put the file in `assets/lottie/` and update this import in `components/LottieHero.tsx`:

```tsx
import animationData from "@/assets/lottie/hero.json";
```

For example, if your file is called `robot.json`, change it to:

```tsx
import animationData from "@/assets/lottie/robot.json";
```

## 3. Customize The Page

Open `components/LottieHero.tsx` and look for the `STUDENT STEP` comments.

Common changes:

- Change the animation size by editing the `width` and `height` values.
- Change `loop` to `loop={false}` if the animation should play once.
- Change the project title and caption in `app/page.tsx`.
- Change the background and text colors in `app/globals.css`.
- Change the browser tab title in `app/layout.tsx`.

## Troubleshooting

- If the page says it cannot find your file, check that the filename in `components/LottieHero.tsx` exactly matches the file in `assets/lottie/`.
- If the animation does not appear, make sure your exported file is valid Lottie JSON, not a zipped file or an image file.
- If the animation is cropped, increase the `width` and `height` values in `components/LottieHero.tsx`.
- If the browser does not update, stop the dev server with `Ctrl+C`, then run `npm run dev` again.

## Workshop Goal

By the end, you should have your own Lottie animation running on a page that you customized yourself.
