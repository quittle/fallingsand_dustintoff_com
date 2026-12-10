import { defineConfig } from "vite";
import { ViteFaviconsPlugin } from "vite-plugin-favicon";

// Generate favicon.ico (plus PNG/touch icons, injected as links) at build
// time from the fire sprite — the site has no dedicated icon PNG — instead
// of checking in a binary .ico. Nearest-neighbor resampling keeps the 10x10
// pixel-art sprite crisp when upscaled to icon sizes.
export default defineConfig({
    plugins: [
        ViteFaviconsPlugin({
            source: "public/Grow/images/fire.png",
            rootIco: true,
            render: { resample: "nearest" },
        }),
    ],
});
