# Verification record · 0.1.0

Tested in desktop headless Chromium at a project subpath. The browser used a 390 × 844 viewport and an 844 × 390 viewport for layout checks. Neither configuration emulates iOS audio-session behavior. No physical iPhone or production GitHub Pages deployment was used.

| Check | Observed result |
|---|---|
| Assign a wolf from Sounds to channel five | Enabled immediately with random calls selected |
| Save a named mix, reload | Wolf selection, random mode, 44% volume and preset name restored |
| Start/stop live playback and change channel gain | Browser reported live playback and completed without script errors |
| Prepare one minute and play the media element | Browser decoded a 60-second stereo track and entered playback |
| Offline status, disconnect, reload, start mix | All 40 required files cached; app and audio worked after network access was disabled |
| Bedside, gallery and landscape layout | Underwater collection opened at 91% darkness; Close worked; landscape page fit the viewport |
| Search Learn | Monroe returned matching offline entries |
| Random timing in rendered PCM | Two controlled random draws placed the first audible wolf event around seconds 12 and 49. One four-minute render had 133 silent one-second windows. Its second event was audible around second 190. Production uses fresh random draws |
| Continuous sound under a random event | Rain-only and rain-plus-wolf sample energy matched during the initial quiet period. They differed during the call |
| Channel timer | A six-second tone was audible before expiry and silent after it. A four-second fade was scheduled |
| Headroom | Peak absolute sample of the tested rain-plus-wolf render was 5,842 on a 32,767 scale. Other mixes and devices may differ |
| Visual review | Inspected all ten gallery images. Scenes depict ground-level sky, land or underwater perspectives |

## Physical iPhone acceptance test

1. Record iPhone model, iOS version, Safari or Home Screen mode, output route and whether Low Power Mode is enabled.
2. While online, wait for all offline files. Quit and reopen in airplane mode. Start a live cricket/lake mix and confirm playback through the intended speaker or headphones. Listen for clicks at loop boundaries and comfortable levels. Compare wolves and coyotes separately. Allow several minutes for a wildlife event.
3. Add a 412 Hz tone with a one-minute channel timer. Keep water continuous and leave the global timer off. Confirm the tone fades while the water continues. Repeat with different channel timers, save the preset and relaunch.
4. Prepare a five-minute track with continuous water, a one-minute tone and intermittent wildlife. Tap Play prepared track, then lock. At one minute, check the tone fade; at three minutes, check water is still audible. Try pause and resume on the lock screen. Let it reach the end. Repeat offline and from the installed Home Screen app. Record any suspension, cutoff, lengthy rendering, interruption or lost controls. A single successful run establishes only that tested configuration.
5. Test live playback separately through a device lock, an incoming interruption, and a Bluetooth route change. Record behavior for each case. Test long-duration bedside playback, reduced motion, auto-lock after visual fade, and wake-lock availability on the actual phone.
6. Test a version update online with saved presets and verify a later airplane-mode launch. Check available space and recovery from cleared site data. Review audio subjectively on speakers and headphones; automated signal checks cannot establish listening quality.
