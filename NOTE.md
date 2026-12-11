# Frep: bottom bar, middle button and bottom sheet

Yash Jadhav · 11 December 2026

## Before and after

The "before" screenshots are from the live Frep app on iOS, taken on 9 and 10 December.

| | Before (live app) | After, iOS | After, Android |
|---|:---:|:---:|:---:|
| **Bottom bar** | <img src="docs/note/before-meals.jpg" width="200" alt="Live app: custom white tab bar with a black disc over the middle slot" /> | <img src="docs/note/after-ios-meals.jpg" width="200" alt="Rebuild on iOS: Liquid Glass tab bar" /> | <img src="docs/note/after-android-meals.jpg" width="200" alt="Rebuild on Android: Material 3 bottom navigation" /> |
| **Dish actions** | <img src="docs/note/before-dish-actions.jpg" width="200" alt="Live app: dish actions pop-up" /> | <img src="docs/note/after-ios-sheet.jpg" width="200" alt="Rebuild on iOS: native SwiftUI sheet" /> | <img src="docs/note/after-android-sheet.jpg" width="200" alt="Rebuild on Android: Material 3 modal bottom sheet" /> |

## What I changed, and why

**Bottom bar.** The live bar is one custom white pill with a black disc over the middle slot. It doesn't match either platform's tab bar. I replaced it with Expo Router's `NativeTabs`, which renders the system's own bar: the Liquid Glass tab bar on iOS 26, which shrinks as you scroll, and Material 3 bottom navigation on Android, with its active-indicator pill and ripple. Frep's icons, colours and font stay, and accessibility, haptics and safe areas come from the OS.

**Middle button.** In the live app it does nothing. I gave it Bites, the short cooking videos, because it's the one part of Frep about discovering food rather than planning it. I built three layouts to compare. Long-press **Menu** on Meals to switch between them.

| Layout | For | Against |
|---|---|---|
| **Middle tab** (default) | Fully native on both platforms. Bites keeps its place when you switch tabs. | Looks like every other tab, so Bites gets no extra emphasis. |
| **Floating button on Meals** | Four clean tabs. Bites opens full screen as an immersive mode. | Bites can only be reached from Meals, and the button sits over content. |
| **Raised centre button** | Closest to today's look and gives Bites the most emphasis. | A custom view over the native bar, which can't shrink on scroll. The least native of the three. |

I haven't picked one. Which is right depends on how often people open Bites and whether they come back to it, and that's a question for usage data.

**Bottom sheet: dish actions (⋯).** I picked it because it opens from every dish card, which makes it the most-used pop-up in the app. It's now one `NativeSheet` component built on each platform's own sheet through `@expo/ui`: a SwiftUI sheet on iOS and a Material 3 `ModalBottomSheet` on Android. The same React content goes inside both. Native behaviour comes free and stays correct: drag to dismiss with the system spring, tap outside to close, Android back to close, height sized to the content, and screen readers announce it as a sheet. The Language picker reuses the same component.

**Libraries.** I chose `@expo/ui` over React Native's `Modal`. `Modal` only gives a full-screen overlay that slides up. Drag to dismiss, the sheet's physics and its sizing would all have to be built by hand, and it still wouldn't feel like either platform's sheet. The other choices: `expo-router` `NativeTabs` for the system tab bars, `expo-glass-effect` for the glass buttons, and `zustand` for two small pieces of shared state (favourites and the tab layout).

## Next, with more time

- **Predictive back:** turn on Android predictive back. It's off in `app.json` at the moment.
- **More sheets:** move Frep's other pop-ups onto `NativeSheet`, with a second, taller detent where the content is long.
- **Language support:** translate the app into Hindi and Marathi, so the Language picker actually switches the app.
- **More native components:** use the platforms' own components in more places across the app.
- **Bite editor:** add a screen for recording and editing your own Bite (reel).
- **Saved favourites:** favourites are kept in memory and reset when the app restarts. Persist them with MMKV.
- **More animations:** add motion to more interactions and transitions.
