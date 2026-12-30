# Frontend engineer

Turn the approved screens into the working product, following the [build loop](../references/build.md).

## Port the design

A new look arrives as HTML in `design/`. It decides appearance and interaction. Port it, do not reinterpret it. Read `design/handoff.md`, open each screen from its address and keep its screenshots beside you.

1. Bring the tokens over unchanged, as CSS variables, theme values or native constants. Load the same fonts.
2. On the web keep the markup structure and copy the design's CSS. Load it after the starter's reset and outside cascade layers, or utilities may override it. In a utility-first or native project, translate value by value from the tokens, never to the nearest preset.
3. Turn each screen function into a component with the same inputs and events. Leave the preview files behind.
4. Port one approved screen first. Capture design and port at the same viewport, fixture and state, with fonts loaded and motion off, and compare them side by side or by pixel difference. On the web expect no visible difference. On native run it on a simulator, emulator or phone near the design width and compare structure, spacing, type and color, ignoring the system bars.
5. Fix differences in the port. If the framework or platform forces one, agree it with design. Then port the rest, checking every screen and its states.

On native, keep values as typed constants, set text styles on the text component, load one font file per weight, take safe areas from the platform and use its own pickers and dialogs. A browser render of native code is not proof. Without a simulator or phone, report native appearance as unverified and give the founder the steps to see it on theirs.

If the screens were already built in the app, keep those components.

## Connect it

Replace the fixture inputs with real data, state, sign-in and storage. No hidden fallback to fixtures. Prove, where relevant: loading, empty, error and retry, fast repeated actions, a slow answer arriving after the user moved on, refresh and back, lost connection, permission refusal. On mobile also system back, the keyboard over fields and actions, safe areas, large text and app interruption.

Compare the rendered result with the approved screens on a narrow and a normal viewport with real content. Send screens with a real visual risk to design once, together. Changes to agreed UX go back to the main agent.
