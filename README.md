# Resonance · The Living Soundscape

Foundation edition 0.1.0. A free, iPhone-first nature mixer with six independent channels. The application runs from static files. All playback, rendering, education text and preset storage happen locally. Source links open only when selected. The included first collection occupies about 100 MB before compression.

## Listen

Open Home and tap **Listen** for Northern Minnesota Summer Night. Keep crickets, frogs and lake waves continuous. In Sounds, search for **wolf**, choose **Add to mixer**, select an available channel, and tap **Assign sound**. The channel starts enabled in **Occasional calls · random**. Set its individual volume. Once playback starts, silence from the wolf channel is expected while it waits for its first call. Other channels continue. Coyotes have their own selection.

Each channel has a playback-pattern selector beside its volume. The random scheduler draws a fresh first arrival and a new quiet interval after each recording finishes. Wolf gaps range from 100 to 320 seconds, coyote gaps from 75 to 260, and loon gaps from 40 to 160. Wolves and loons each have two credited recordings; successive random events rotate away from the last one used. Other wildlife has one recording per selection in this edition. A prepared track fixes the random placements for that particular render; preparing it again draws a new arrangement.

Open a channel timer to enter any duration up to 1,440 minutes. Zero means continuous. For example, enable a 412 Hz pure tone at a low level, give it 20 minutes and leave the other channel timers at zero. The tone fades over its final four seconds. Editing a channel’s sound, mode, carrier or timer restarts that channel; the volume slider adjusts gain in place. The Settings sleep timer fades the whole live mix. Save a named preset from Mixer. Open it again from Home to edit, duplicate or favorite it. Visual settings are included when you save. Presets belong to this browser, site address and device.

## Publish through GitHub Pages

1. Unzip the archive. Create or open a public GitHub repository. Place the extracted files at the repository root so that index.html, sw.js and the assets folder are siblings. Upload the files and folder, not the ZIP. Preserve the structure. There is no build step or package install.
2. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, and save. Wait for the deployment to finish and open the HTTPS address shown there.
3. On iPhone, open the address in Safari. Use Share → Add to Home Screen if desired. Open the installed copy online for its first use. In Settings, wait for **Available offline**. Close, enable airplane mode and reopen that same copy to verify storage on the phone.
4. For desktop development, run `python3 -m http.server 8000` from this folder and open `http://localhost:8000/`. Opening index.html directly from Files bypasses the web origin and service worker required by the app.

GitHub documents a 1 GB published Pages site limit, a recommended 1 GB source repository limit and a soft monthly bandwidth limit of 100 GB. Browser uploads permit up to 25 MiB per file. Regular Git blocks files larger than 100 MiB. Individual files here fit the browser-upload limit. Documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits and https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github

## Modes and device limits

Live Mixer provides independently editable audio and long-running timers. Journey uses a shuffled image collection, a slow crossfade, darkness control, optional motion, and a screen-filling overlay with native fullscreen where available. Bedside starts at 91% darkness or darker. Tap the image to reveal Close. Set image darkness to 100% for a black screen. A timed fade to black releases the optional screen wake lock. Device brightness and physical screen power stay under system control.

For a lock-screen trial, prepare a 1-, 2- or 5-minute stereo track. Tap **Play prepared track** after rendering, then lock the phone. Natural sounds, volumes, tones, timers and random events are baked in using the same scheduling code as the live mixer. Events scheduled beyond the track end are omitted. The rendered track has a four-second ending fade and stops. Each preparation starts a new timed session. Live settings take effect on a subsequent preparation. This edition does not provide an overnight rendered mix. Live Web Audio, media interruption handling and HTML audio while locked require physical iPhone checks; see TESTING.md.

The background WAV uses 24,000 samples/second, two channels, 16-bit PCM: 5.76 MB per minute. Five minutes requires a 28.8 MB WAV plus about 57.6 MB of floating-point render output and additional decoded assets / browser overhead. Some iPhones may require a shorter render. The first collection is cached together. If Safari clears site data, reconnect and let the cache fill again. Clearing website data can also remove personal presets.

## Incremental updates

Keep this release archive as the original. Work in a new copy or Git branch. Use app-relative paths. catalog.json holds per-asset credits, individual license links, modifications and stable IDs. A new recording or photograph with the same schema appears in the library without a build. Use a unique ID; do not repurpose old IDs referenced by personal presets. Keep generated source definitions in engine.js. Add educational entries to research.json with evidence classification, source dates, URLs, timestamps where established and verification status. Include additional sounds in curated presets only when the matching file and credit are available.

Run `python3 update_offline.py 0.1.1` (or the next new release number) after changing any cached content. This updates offline.json and the service worker’s build stamp. Commit changed files plus the updated manifests together. Existing users reopen online to obtain the update. For a release with changed content schema, add a migration for stored presets. Test from a project subpath and in airplane mode before sharing.

## What ships

- Nineteen source recordings, including alternate wolf and loon takes. Seven generated options include a pure tone, Om-inspired drone, binaural pair, amplitude modulation and three noise colors.
- Ten reviewed ground-level, underwater and sky photographs. Collections cover lakes, the Oregon coast, forest, underwater, storms and aurora. Some collections currently have a single image.
- Nine curated presets. Geographic preset names describe the intended soundscape. Each field recording retains its own source location and attribution. The featured mix includes a real lake recording from Florida and a field cricket recorded in a garage.
- Thirty-eight searchable learning entries, including all requested frequency values or ranges. Low-frequency demonstrations use a pulsing audible carrier. The 1994 Monroe transcript entry includes the time for the 100/104 Hz example. The 1997 pyramid accounts have a more limited level of verification.
- LICENSES.md, catalog.json, original-assets.json and research.json provide the licensing and research registers. TESTING.md records completed checks and the iPhone procedure.

## Expansion still open

The master brief remains the expansion target. Region-verified northern Minnesota summer insect recordings, hydrophone soundscapes, fire, additional mammals, birds and amphibians, crystal bowls, more storm and seasonal galleries and remaining curated presets are outstanding. The history library needs broader cross-cultural sources, additional listening-duration traditions, extended tuning history and primary-audio verification of the 1997 broadcasts. The prototype has no automatic sound-to-gallery matching, preset export/import or downloadable regional packs. Lock-screen reliability and extended-duration rendering remain engineering work.
