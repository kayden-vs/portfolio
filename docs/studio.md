# Rohit’s studio

The portrait takes its tousled hair, facial hair and black hoodie from [Rohit’s photograph](../pic.png). The headphones, laptop stickers and color palette are design choices. The signature and large ROHIT ROY letterforms are drawn as local SVG paths. The full name appears in the document title, accessible heading, ID pass and bio.

## Objects and motion

- [Portrait](../src/portrait.js) uses shaped meshes, spline sweeps for individual locks of hair, facial details and a headphone lead that bends with the right ear cup. The head follows the pointer, blinks, winks and moves to the tempo of the [score](../soundtrack.js).
- [Project miniatures](../src/machines.js) illustrate webhook delivery, order matching, job discovery, traffic inspection and snippet sharing. Each model has its own moving parts, camera distance and viewing angle. The gallery draws the selected model and any departing models in the same depth buffer. The project notes reuse these scenes. Each demo maps the selected step or traffic rate to the moving parts, using the same worker as the gallery. The demos run entirely in the browser.
- [Desk models](../src/desk.js) include an illustrated personal pass, a mechanical keyboard with independently moving keycaps and a metal merge symbol.
- The [page controller](../src/studio.js) handles input and sends the latest positions to the [render worker](../src/renderer.js). Only one frame can be in flight. Objects get a preview frame just before they scroll into view. The controller pauses background scenes when a dialog is open and stops rendering when the tab is hidden. With reduced motion, demos update once per step.
- The worker shares one WebGL 2 context across sections, batches rigid meshes and adjusts resolution based on render time. Each section has its own canvas that scrolls with the document. Browsers without worker rendering run the same renderer locally and copy frames to a 2D canvas. The portrait uses its WebP still until the first live frame arrives.
- The [build step](../scripts/occlusion.mjs) integrates surface visibility over 94 directions and stores a byte per vertex. The [shaders](../src/materials.js) combine that information with a studio lighting setup, tint, specular reflections and surface grain. The [fallback script](../scripts/posters.mjs) uses the live scene to generate still WebP images and the smaller project thumbnails. After changing the project models, run `npm run bake -- relay zaraba jobradar sentinel cipherbin`, then `npm run build` and `npm run posters -- machine` with the local server running.
- The [navigation code](../src/scroll.js) uses Lenis for wheel and anchor transitions. Touch retains native scrolling. The operating system’s reduced motion setting and the footer pause control disable automated motion.

## References and credits

I studied the character staging and oversized type in [Chirpley](https://www.awwwards.com/sites/chirpley), the camera and depth in [Lusion v3](https://www.awwwards.com/sites/lusion-v3) and the focus on one personal object in [Lando Norris](https://www.awwwards.com/sites/lando-norris). The geometry, lettering, project graphics and sound were created for Rohit.

The page uses locally served [Archivo](https://fontsource.org/fonts/archivo), [Manrope](https://fontsource.org/fonts/manrope), [Chivo Mono](https://fontsource.org/fonts/chivo-mono) and [Caveat](https://fontsource.org/fonts/caveat). Licenses are stored with the [font files](../assets/fonts). GitHub and LinkedIn marks come from [Bootstrap Icons](https://icons.getbootstrap.com/) under its [MIT license](../assets/icons/BOOTSTRAP-LICENSE.txt).

The browser scripts include [Three.js](https://threejs.org/) and [Lenis](https://github.com/darkroomengineering/lenis). Their [Three.js license](../assets/studio/THREE-LICENSE.txt) and [Lenis license](../assets/studio/LENIS-LICENSE.txt) ship alongside the scripts.

The [keycap artwork](../src/legends.js) uses [Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/tree/16.41.0/icons) and the Docker, Vitest and AWS marks from [13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0/icons) under [CC0](../assets/icons/SIMPLE-ICONS-LICENSE.md). The SQL, REST and Protobuf symbols are drawn in [desk.js](../src/desk.js). The renderer projects the resting centers of the switches onto the screen each frame so a rising cap keeps the same target.
