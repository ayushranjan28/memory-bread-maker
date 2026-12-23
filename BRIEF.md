# Product Brief — Memory Bread Maker (Anki-Pan 3000)

## Who It's For
Students (like Nobita) who get stressed before quizzes or exams and want a fun, visual way to review key formulas, vocabulary, and study notes.

## What It Does
A web companion for Doraemon's **Memory Bread Maker** gadget. You type or pick a study note, customize your toast (flavor, language, and Zero-Sugar Crispy Mode), scan & toast it onto a virtual slice of Memory Bread, and "eat" slices to track what you've memorized—complete with a Study-Break Bell after every 3 slices.

## What's On the Screen
1. **Doraemon Header**: Title, golden bell badge, and a live **Slices Eaten** counter with a Study-Break indicator.
2. **4D Scanner Input Panel**: Text area for your study note, quick-fill preset chips (Math, Science, History), Flavor selector, Language selector, Zero-Sugar toggle, and **Scan & Toast Bread** button.
3. **Toaster & Memory Bread Preview**: Visual toast slice showing your toasted note, flavor styling, language tag, and an **Eat Slice** button.
4. **Memorized Notes Tray**: A list of slices you've eaten so you can review everything you've learned.

---

## Prompt Used to Build the App
> Build a single-page web app for **Memory Bread Maker (Anki-Pan 3000)** using HTML, CSS, and vanilla JavaScript with a Doraemon theme (sky blue `#0096e6`, collar red `#e60012`, bell gold `#ffd700`, and rounded card UI).
>
> **Layout:**
> - Top header with the gadget title, Doraemon bell icon, and a live counter of slices eaten.
> - Left panel: Study note textarea, 3 quick-preset buttons (Physics, Geometry, Japanese), Flavor dropdown (Classic Butter, Golden Honey, Dorayaki Red Bean), Language dropdown (Original, Japanese, Spanish, French), Zero-Sugar Crispy Mode checkbox, and a primary **"Scan & Toast Bread"** button.
> - Right panel: A Memory Bread preview card styled like a golden slice of toast that displays the toasted note, flavor badge, and an **"Eat Slice"** button, plus a **Memorized Notes Tray** below.
>
> **Button Interactions:**
> - Tapping **"Scan & Toast Bread"** validates the note isn't empty, runs a 1.5-second scanning/toasting animation, applies the chosen flavor/zero-sugar/translation styling, and enables **"Eat Slice"**.
> - Tapping **"Eat Slice"** animates the slice being memorized, adds it to the Memorized Notes Tray, increments the counter, and rings the **Study-Break Bell** (visual banner + gentle Web Audio chime) every 3 slices.
