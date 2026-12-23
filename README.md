# Anatomy of the agent

Open [index.html](index.html) to present the 12-minute talk. Share [recap.html](recap.html) with the audience afterward. Each file works independently in a modern browser, including offline. Only the optional reference links need the internet.

Use the [printable speaker script](speaker-script.html) on a second screen or print it. Its [Markdown source](speaker-script.md) also supplies the timed notes in both decks. The time ranges are rehearsal targets. The proposed two-attempt limit is an example for this pilot.

Click the slide, press Space or the right arrow, or swipe left to advance. The eleven slides carry one message: buy or rent the machinery, and build the context. The cover shows the whole robot. The camera zooms in on its brain, then pulls back to reveal the body and the desk. Slide 5 zooms in on the telephone to show how people communicate with the agent. Slide 6 shows how the agent uses connected tools. Each component is labelled Rent, Buy, Reuse or Build. Slide 8 breaks context into six sources with owners. Slide 9 follows a login bug through seven steps, from an engineer assigning the task in the GitHub Copilot app to the agent opening a pull request for review. Select any of the seven icons to jump to that step. The first step shows how GitHub sets up the cloud workspace. Slide 10 shows the architecture layers and slide 11 makes the request to management. Use the left arrow to go back. Press F for full screen, O for the overview, N for notes and Esc to dismiss a panel. Notes appear on the presentation screen. The camera respects reduced motion preferences.

Recap mode follows the same sequence with more context. Select a product to see how it fits the example and open its documentation. On the connections slide, select a tool on the office wall or use the names below it on a phone. Press R to switch modes without losing your place.

Animal sizes and cost symbols are hypothetical. The company marks identify product examples. The examples are independent and do not imply a vendor ranking or compatibility between products.

## Editing

Run `node build.mjs` to rebuild the presentation, recap and printable script. Edit narration and stage cues in speaker-script.md. Preserve the numbered headings and time ranges. No package installation is required. Edit slide copy, camera framing, the context and architecture diagram content and source links in src/content.js, the layered scene in src/scene.svg, and interactions in src/deck.js. Layout and typography live in src/style.css. The SVG uses a shared coordinate system. Each layer starts at its zero-based `data-from` slide and stays in the room unless it has an explicit `data-through` value. The seven close-ups for the example are in src/deck.js. The earlier portable deck is in previous-version/index.html.

The black-and-white line drawings live in `src/scene.svg` and `src/symbols.svg`. The brain is shared between the opening, the robot and the architecture diagram. The build embeds the SVGs, Inter font, Lucide icons, Simple Icons company marks and licenses in each standalone deck.
