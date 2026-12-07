# Stage 6 production audit

December 7, 2026. The baseline was a production build of Stage 5 at `fbc5f47`. Stage 6 was built and tested locally. The configured release candidate used a reserved test hostname. The ordinary review build in `dist/` retains its preview indexing settings.

## 1. Issues discovered

- The hero initially rendered its text transparent. The two local fonts were discovered through CSS, and four short entrances loaded the React Motion animation machinery.
- The torus had no continuous animation loop. It calculated 9,504 point projections for 2,376 distinct vertices, then drew every face on the UI thread. A draw took approximately 162 ms in an instrumented local desktop run. Resize and theme updates could trigger work while the plot was offscreen.
- Desktop keyboard order reached the theme control before the navigation links. The brand and case-study buttons had accessible names that omitted or interrupted their visible labels. Short mobile viewports could clip the navigation panel.
- The page had a title but lacked a description, sharing image, structured data and explicit indexing configuration. Browsers requested a missing favicon, which produced a console error.

## 2. Fixes implemented

- Hero text is readable on first paint. The hero and project cards use Motion’s small native-animation entry point. Entrances respect reduced motion, intersection and document visibility. Both local WOFF2 fonts preload from the HTML. Existing cover dimensions, lazy loading and full-resolution gallery images are preserved.
- The canvas shares vertices, defers mesh creation, coalesces resize work and skips identical dimensions. A worker renders visible frames with OffscreenCanvas. The UI thread displays the bitmap. Browsers without worker support use the same drawing routine locally. An instrumented desktop run measured the main-thread bitmap draw at approximately 8 ms. This measures the presentation call, not the worker’s end-to-end rendering time.
- Keyboard order follows the visible header, the mobile menu can scroll in short windows, and the brand and project buttons expose their visible labels. Gallery announcements include the position and caption. Dialog scroll padding accommodates the sticky toolbar. A stable scrollbar gutter avoids shifting the page when a dialog opens.
- The built HTML includes the portfolio title and description, Open Graph and Twitter Card metadata, the original 1200 × 630 sharing image, an NM favicon and Person JSON-LD. The schema reuses the owner’s name, verified social profiles and university affiliations. Build-time configuration supplies deployment-specific URLs.

## 3. Lighthouse

Lighthouse 13.7.0 ran in headless Edge against locally served static files with gzip, using its simulated mobile and desktop profiles. The baseline and default preview each had one cold run per profile. The configured candidate had three cold runs per profile. Its scores were identical across all three runs. These are local lab measurements.

| Build and profile               | Performance | Accessibility | Best Practices | SEO |
| ------------------------------- | ----------: | ------------: | -------------: | --: |
| Stage 5 mobile                  |          95 |           100 |             96 |  91 |
| Stage 5 desktop                 |         100 |           100 |             96 |  91 |
| Stage 6 configured mobile       |         100 |           100 |            100 | 100 |
| Stage 6 configured desktop      |         100 |           100 |            100 | 100 |
| Stage 6 default preview mobile  |          96 |           100 |            100 |  66 |
| Stage 6 default preview desktop |         100 |           100 |            100 |  66 |

The default preview’s sole failed binary audit was indexability, as intended. For the configured candidate, the following values are medians of the three runs for each metric.

| Metric                               | Stage 5 mobile | Stage 6 mobile | Stage 5 desktop | Stage 6 desktop |
| ------------------------------------ | -------------: | -------------: | --------------: | --------------: |
| First Contentful Paint               |         0.75 s |         0.76 s |          0.37 s |          0.34 s |
| Largest Contentful Paint             |         2.18 s |         0.76 s |          0.49 s |          0.34 s |
| Total Blocking Time                  |         202 ms |          10 ms |            1 ms |            0 ms |
| Cumulative Layout Shift              |              0 |              0 |           0.016 |               0 |
| Page transfer reported by Lighthouse |      276,936 B |      255,144 B |       276,936 B |       255,144 B |

## 4. Bundle and assets

These are exact file sizes for the configured candidate. Gzip figures sum each file compressed individually using Node’s default gzip settings. Lighthouse transfer weights above also reflect actual requests and headers.

| Output                           |     Stage 5 |     Stage 6 |    Change |
| -------------------------------- | ----------: | ----------: | --------: |
| JavaScript, including the worker |   328,957 B |   264,447 B | −64,510 B |
| JavaScript, gzip                 |   105,596 B |    83,783 B | −21,813 B |
| CSS                              |    24,936 B |    24,479 B |    −457 B |
| CSS, gzip                        |     6,486 B |     6,355 B |    −131 B |
| Two local fonts                  |    59,060 B |    59,060 B |       0 B |
| Eighteen project WebPs           | 1,524,996 B | 1,524,996 B |       0 B |
| Complete output                  | 1,947,855 B | 2,044,565 B | +96,710 B |

The 158,589-byte sharing PNG accounts for the increase on disk. A normal page visit does not request it. All 18 WebPs have identical SHA-256 hashes to Stage 5. The initial page requested cover images only. The sixteen full-resolution captures loaded through their galleries. The dependency manifest and lockfile are unchanged. Browser-test and audit tooling stayed outside the app.

## 5. Verification

| Area                      | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build quality             | Production build, strict application and tooling type checks, ESLint, Prettier and Git whitespace checks passed.                                                                                                                                                                                                                                                                                                                                                                                      |
| Responsive behavior       | Chrome for Testing 159, Edge 158 and Playwright Firefox 159 passed at 320 × 568, 768 × 1024 and 1440 × 900 in light and dark themes. Rendered hero, contact and enlarged-gallery layouts were inspected. No horizontal page overflow or broken gallery images appeared. The 667 × 285 mobile menu remained usable.                                                                                                                                                                                    |
| Keyboard and semantics    | Checked skip navigation, one page heading and five subsequent section headings, anchor targets, mobile menu opening and dismissal, keyboard order, case-study triggers, native nested dialogs, Escape and focus restoration. All sixteen screenshots decoded at their declared dimensions. Tested previous/next, selection, arrow keys, enlargement, original-size panning and caption status updates.                                                                                                |
| WCAG 2.2 AA review        | Twenty-two axe scans covered both palettes, the page, open navigation, case studies and enlarged images. They reported zero violations. Minimum contrast of primary, secondary and accent text on the page and surface colors was 5.83:1 in light mode and 7.96:1 in dark mode. Focus colors exceeded 5.4:1 and control borders exceeded 3.2:1 on those surfaces. WCAG text-spacing overrides passed reflow checks at all three widths. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)                     |
| Interaction and rendering | Verified persisted theme selection, contact links, clipboard success and fallback selection, back-to-top, case-study links from Skills and Education, and reduced motion. Instrumented checks observed a single idle canvas paint, no redraw on offscreen resize or theme change, and a redraw on return. A simulated Page Visibility transition paused an active entrance. Worker and fallback paths produced visible pixels in all three browsers.                                                  |
| Paths and discovery       | Loaded the build at both supported mount points. Checked that project-mounted asset and worker requests stayed under `/portfolio-v2/`. Direct section fragments worked. Separate builds verified the canonical, absolute social image, JSON-LD, robots directive and sitemap for a root-domain URL and a project-path URL.                                                                                                                                                                            |
| Public assets and links   | Reviewed shipped gallery images, redactions, covers and sharing artwork. The WebPs contain no EXIF or XMP chunks. The output inventory contains no private PDFs, source captures, source maps, environment files or audit artifacts. All three repository URLs resolve to public GitHub repositories. The contact email and LinkedIn destination match the owner’s [public GitHub profile](https://github.com/Nihat001). LinkedIn blocked independent automated verification of the destination page. |

## 6. Remaining limits and assets

The local checks cover browser behavior, contrast, keyboard use and accessibility rules. A listening session with a screen reader, physical-device testing and real-user performance data remain outside the measured evidence. Aether retains its technical illustration pending screenshots. The optional CV download remains hidden pending a reviewed PDF at `src/assets/cv/Nihat-Masimli-CV.pdf`. The IBM certificate has no verified individual credential URL.

## 7. Deployment readiness

The static output is ready for owner review at either hosting path. The default build deliberately omits the canonical, Open Graph page URL and sitemap, and emits `noindex,follow`. Once the owner approves the public destination, set `SITE_URL` to its absolute HTTPS directory and rebuild. This enables indexing and emits the corresponding sitemap and absolute metadata. On GitHub Pages project hosting, the origin-root robots file governs crawling. Hosting instructions are in the [README](../README.md).
