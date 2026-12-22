# Anatomy of an AI agent

Open [index.html](index.html) to present the 12-minute talk. Share [recap.html](recap.html) with the audience afterward. Each file works independently in a modern browser, including offline. Only the optional reference links need the internet.

Use the [printable speaker script](speaker-script.html) on a second screen or print it. Its [Markdown source](speaker-script.md) also supplies the timed notes in both decks. The time ranges are rehearsal targets. The proposed two-attempt limit is an example for this pilot.

Click the slide, press Space or the right arrow, or swipe left to advance. The ten slides carry one message: buy or rent the machinery, and build the context. The camera pulls back from the brain to the worker, the desk and the company tools on the office wall. Each component is labelled Rent, Buy, Reuse or Build. Slide 7 breaks context into six sources with owners. Slide 8 follows a login bug through six steps, including the agent gathering context, running both required tests and handing off to an engineer. Slide 9 shows the architecture layers and slide 10 makes the request to management. Use the left arrow to go back. Press F for full screen, O for the overview, N for notes and Esc to dismiss a panel. Notes appear on the presentation screen. The camera respects reduced motion preferences.

Recap mode follows the same sequence with more context. Select a product to see how it fits the example and open its documentation. On the connections slide, select a tool on the office wall or use the names below it on a phone. Press R to switch modes without losing your place.

Animal sizes and cost symbols are hypothetical. The company marks identify product examples. The examples are independent and do not imply a vendor ranking or compatibility between products.

## Editing

Run `node build.mjs` to rebuild the presentation, recap and printable script. Edit narration and stage cues in speaker-script.md. Preserve the numbered headings and time ranges. No package installation is required. Edit slide copy, camera framing, the context and architecture diagram content and source links in src/content.js, the layered scene in src/scene.svg, and interactions in src/deck.js. Layout and typography live in src/style.css. The SVG uses a shared coordinate system. Each layer starts at its zero-based `data-from` slide and stays in the room unless it has an explicit `data-through` value. The six close-ups for the example are in src/deck.js. The earlier portable deck is in previous-version/index.html.

The [worker](assets/worker.webp) was created with the built-in image generation tool. Animal icons come from the original illustration sheet. Company and project logos come from Simple Icons v11 and v14. The Inter, Lucide and Simple Icons license files are in assets and embedded in both HTML files.

<details>
<summary>Worker illustration prompt</summary>

Use case: illustration-story. Portrait-format illustration of ONE full-length human office worker on a truly TRANSPARENT background (no shadow), for a flat educational animation. A polished and charming minimal editorial illustration. Front view, symmetrical, standing fully upright facing straight at viewer. A friendly young adult man with warm medium tan brown skin, big simple navy dot eyes, a simple small curved smile, a very neat thick round crop of midnight-navy dark hair with an oversized voluminous wavy top. Person has a slightly oversized round head, about 1/4 of the total height. Full body and both shoes included, centered with clear margins. His upper arms are down beside his torso, his elbows are bent halfway up with both forearms extending out to left and right, BOTH hands empty, palms upwards, like he's presenting something over each open hand. Straight relaxed legs. He wears a bright cobalt BLUE #235CF2 long-sleeve crewneck sweater with subtle small pale blue collar underneath. Loose deep navy tailored trousers. Flat cobalt sneakers with white soles. A few dark blue shadow shapes in clothing to give excellent simple form. No graphics on his sweater, no writing. NO accompanying objects. A professional, graphic, modern European wayfinding illustration in smooth bold vector shapes. Strictly flat 2D with big solid color fills, few details, no outlines, no texture, no gradients. NOT photoreal, not 3D. No decoration. Crisp, like a spot illustration for a leading tech brand. Keep it simple enough to read as an icon.

</details>

<details>
<summary>Handbook scene illustration</summary>

The built-in image generation tool used the worker as a reference for [the reader](assets/reading.webp).

Use case: illustration-story. Edit the existing original flat human office worker illustration. Preserve his character design, same face, warm tan skin, navy hair and bright blue outfit, dot eyes, pale blue shirt collar, proportions and minimal flat two-dimensional style. Show ONLY a new waist-up, front view pose of this worker actively reading an OPEN blue hardcover handbook he holds naturally with BOTH hands in front of his blue sweater. Head bent forward slightly, eyes looking DOWN at its pages, absorbed in reading. Book is open in a wide V from viewer's perspective, white stacked page edges along the top, cobalt covers, navy spine. One large simple white checkmark printed on the visible right blue cover, no words. Hands support both bottom corners. Keep the entire book, arms, hair and torso to waist fully visible, do not crop anything off. Center this single bust with no legs and no other objects. High fidelity to the source face and palette. Maintain flat solid fills and simple shapes. Plain fully transparent background. No text. No shadows outside the figure, no haze, ignore transparent areas of the source image. Square aspect ratio.

</details>
# intro-to-agentic-development
# intro-to-agentic-development
