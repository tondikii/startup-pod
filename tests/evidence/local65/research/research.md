# Museum guide · direction review v1

How can visitors recover one-handed in a dim gallery and read a long label without losing the scanner? Brand unspecified. [Flow v1](app-flow.md)

## What the local mocks show

- [Guide](guide.html) pairs Scan and Code navigation with an Exhibit heading and Return to scan. Borrow the explicit return path for S3. Repeating navigation above long text could waste reading space.
- [Ticket](ticket.html) places Enter ticket number before Scan again under Boarding pass. Borrow the direct alternative for denied access in S1. Equal emphasis on both actions could obscure the next step.
- [Catalog](catalog.txt) describes a gated premium app. No inspectable example, so its marketing claims carry no weight. The two accessible fragments show markup only. Layout, styling, transitions and usability remain unverified.

## Proposed compositions

**A · Gallery label (recommended)**. A quiet scanner opens a full-page reading column. A serif exhibit title leads into a language selector and generous system sans text. Keep Scan again in a bottom bar. This gives translated paragraphs room with little implementation overhead. Reserve space for the bar at high zoom.

**B · Field instrument**. A dominant viewfinder sits above a thumb-height action tray. On success freeze scanning and expand the tray into a scrollable sheet with a compact sans heading, monospaced code and language buttons. Strong spatial continuity, but reduced reading height and harder focus and scroll management. Include a visible expand button to avoid gesture dependence.

### Same sample in two palettes

| Sample | Ground | Body | Action text | Body / action contrast against ground |
|---|---|---|---|---|
| Exhibit 042 · Scan again | #101820 | #F6F2E8 | #FFD166 | 16.0 / 12.4 to 1 |
| Exhibit 042 · Scan again | #141414 | #F3F3F3 | #79E2CE | 16.6 / 11.9 to 1 |

Calculated from sRGB relative luminance on opaque backgrounds. Keep controls off live imagery. Test enlarged text, focus visibility and glare on device.

Choose A with warm amber for a restrained reading experience, or specify a combination of layout, type and palette. Direction selection and starter readiness precede any interactive preview.
