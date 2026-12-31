# @healing-icons/react

[![npm](https://img.shields.io/npm/v/@healing-icons/react?color=059669)](https://www.npmjs.com/package/@healing-icons/react) [![downloads](https://img.shields.io/npm/dm/@healing-icons/react?color=059669)](https://www.npmjs.com/package/@healing-icons/react)

3,500+ icons in 4 styles as React components, with built-in spring animations. Tree-shakable, typed, MIT.

[Browse all icons](https://healing-icons.vercel.app)

## Install

```bash
npm install @healing-icons/react
```

## Usage

```jsx
import { HeartIcon } from "@healing-icons/react"; // outline (default)
import { HeartIcon as HeartFill } from "@healing-icons/react/fill";

<HeartIcon />                          // 24px, follows the text color
<HeartIcon size={32} color="tomato" />
<HeartFill title="Favorite" />         // accessible label (otherwise aria-hidden)
<HeartIcon animate="hover" />          // plays its animation on hover
```

Styles: `@healing-icons/react/outline`, `/outline-duo`, `/fill`, `/fill-duo` (`/glyph-duo` still works: it is the old name of `/fill-duo`).

Every icon is exported as `<PascalName>Icon` (`arrow-left` becomes `ArrowLeftIcon`; names starting with a digit become
`Icon<Name>`). Each icon is its own module, so bundlers only include the icons you import. One icon can also be imported
by path: `import TrashIcon from "@healing-icons/react/outline/trash"`.

## Props

All SVG props, plus:

| Prop | Default | |
| --- | --- | --- |
| `size` | `24` | Width and height (number or CSS length) |
| `color` | `currentColor` | Icon color |
| `secondaryColor` | `color` | Color of the secondary layer of duo icons |
| `strokeWidth` | icon's own | Stroke width of stroked icons, in viewBox units (24-unit grid, 2 by default) |
| `title` | | Accessible label; without it the icon is `aria-hidden` |
| `animate` | `"none"` | `"hover"`, `"click"`, `"mount"` (once when shown) or `"loop"` (rests 1.2 s between runs; `loader` icons spin without a pause) |

## Upgrading from 1.x

2.0 moves every icon from an 18 x 18 grid to 24 x 24. Names, imports and rendered sizes stay the same. If you pass `strokeWidth`, multiply it by 4/3 (1.5 becomes 2).

## Upgrading from 0.x

1.0 keeps `size`, `color`, `secondaryColor`, `strokeWidth` and `title`. `absoluteStrokeWidth`, `HealingIconsProvider`, `DynamicIcon` and `animations.css` are gone: use `animate` for motion. Full list: https://healing-icons.vercel.app/docs/#upgrade

## Animation

Each icon carries its own motion, the same as on the website: hand-made keyframes for popular icons, a preset by
category for the rest. Springs are computed ahead of time and played with the Web Animations API, so there is no
animation library to install. Retriggering mid-run blends smoothly into the new run. Users who turn on reduced motion
see a still icon.

Use animation sparingly: an empty state, a success message, a feature card. Keep toolbars, menus and buttons on static
icons.

## Changelog

### 2.0.0

- Breaking: every icon is now on a 24 x 24 grid (`viewBox="0 0 24 24"`) with a 2-unit stroke, scaled evenly from the 18 x 18 grid and 1.5 stroke. Shapes, motion, names, imports and rendered sizes stay the same.
- If you pass `strokeWidth`, multiply it by 4/3 (1.5 becomes 2).

### 1.0.13

- Redrawn or new motion: `BorderXIcon`, `BorderYIcon`, `ProgressSegments1Of4Icon`, `ProgressSegments2Of4Icon`, `ProgressSegments3Of4Icon`.
- Renamed (the old names still work, deprecated): `AirBaloonIcon` is now `AirBalloonIcon`, `Baloon2Icon` is now `Balloon2Icon`, `BaloonHeartIcon` is now `BalloonHeartIcon`, `BaloonIcon` is now `BalloonIcon`, `BaloonsHeartIcon` is now `BalloonsHeartIcon`, `Calculator3Icon` is now `DivisionIcon`, `ChessQueenIcon` is now `ChessKingIcon`, `CircleOpenDownLeftIcon` is now `CircleOpenArrowDownLeftIcon`, `CircleOpenDownRightIcon` is now `CircleOpenArrowDownRightIcon`, `CloudeCodeIcon` is now `CloudCodeIcon`, `HalfDashedCirclePlayIcon` is now `CircleHalfDashedPlayIcon`, `HalfDottedCircleOneIcon` is now `CircleHalfDottedOneIcon`, `HalfDottedCirclePauseIcon` is now `CircleHalfDottedPauseIcon`, `HalfDottedCirclePlayIcon` is now `CircleHalfDottedPlayIcon`, `HalfDottedCircleStopIcon` is now `CircleHalfDottedStopIcon`, `Label2CheckIcon` is now `Label3CheckIcon`, `Label2MinusIcon` is now `Label3MinusIcon`, `Label2PlusIcon` is now `Label3PlusIcon`, `Label2SlashIcon` is now `Label3SlashIcon`, `RollerBladeIcon` is now `PizzaCutterIcon`, `StrokeButCapIcon` is now `StrokeButtCapIcon`, `TableColMergeLeftRightIcon` is now `TableColMergeLeftIcon`, `UserLaptopSparklesIcon` is now `UserLaptopSparkleIcon`.

### 1.0.12

- `AiLoadingIcon`, `LoadingStatusIcon` and `LoadingStatus2Icon` have new motion and spin without a pause with `animate="loop"` (the last two keep their squash motion in Fill).
- `Loader6Icon` is redrawn in Outline Duo as a single arc, matching the other styles, and now spins there too.
- `FireworksIcon`, `FaceSadIcon`, `FaceSad2Icon` and `FaceWoozyIcon` had the drawing of another icon in Outline; they now match their other styles.
- `ArrowsExpandDiagonal2Icon` points the right way in Fill Duo, and `StorageUnit2Icon` has its boxes back in Fill Duo.

### 1.0.11

- `animate="loop"` on `LoaderIcon` and `Loader2Icon` to `Loader6Icon` now spins at a constant speed with no pause between turns (`Loader6Icon` in Outline Duo keeps its press motion).
- `FillLoaderIcon` fills its bars one by one in Outline, Outline Duo and Fill Duo.

### 1.0.10

- Redrawn or new motion: `Loader2Icon`, `Loader3Icon`, `Loader4Icon`, `Loader5Icon`, `LoaderIcon`.

### 1.0.9

- Redrawn or new motion: `AlignTidyUpIcon`, `BoltLightningSlashIcon`, `BroomSparkleIcon`, `Bucket2Icon`, `ButtonCursorIcon`, `ButtonIcon`, `Camera2OffIcon`, `CheckDoubleIcon`, `CircleCheckPlus2Icon`, `CircleCompose3Icon`, `ClipboardLinkIcon`, `ClipboardSlashIcon` and 34 more.

### 1.0.8

- Redrawn or new motion: `AlignTidyUpIcon`, `BoltLightningSlashIcon`, `BroomSparkleIcon`, `Bucket2Icon`, `ButtonCursorIcon`, `ButtonIcon`, `Camera2OffIcon`, `CheckDoubleIcon`, `CircleCheckPlus2Icon`, `CircleCompose3Icon`, `ClipboardLinkIcon`, `ClipboardSlashIcon` and 36 more.

### 1.0.7

- Redrawn or new motion: `AiDeveloperIcon`, `AlarmCheckIcon`, `Align3HorizontalIcon`, `AmbulanceIcon`, `AsteriskIcon`, `AxisXIcon`, `AxisYIcon`, `AxisZIcon`, `BalanceOff2Icon`, `BalanceOffIcon`, `BallBaseballIcon`, `BallotRectIcon` and 180 more.

### 1.0.6

- Redrawn or new motion: `AddMagicIcon`, `AddressBookIcon`, `AdjustContrast2Icon`, `AdjustContrastIcon`, `AirplayIcon`, `AlarmAlertIcon`, `AlarmCheckIcon`, `AlarmClockIcon`, `AlarmMinusIcon`, `AlarmPlusIcon`, `Album3Icon`, `AlertQuestionIcon` and 1541 more.

### 1.0.5

- Redrawn or new motion: `AbstractDotsIcon`, `AccessibilityIcon`, `AddItemIcon`, `AddMagicIcon`, `AddSectionIcon`, `AiAgentsIcon`, `AiDeveloperIcon`, `AiLoadingIcon`, `AirBaloonIcon`, `AirbagIcon`, `Album2Icon`, `Album3Icon` and 1578 more.

### 1.0.4

- Every module now starts with `"use client"`, so icons can be imported straight into React Server Components (Next.js App Router) without a wrapper file. Other setups ignore the directive.

### 1.0.3

- New: `Video2Icon` in `/outline-duo`, so video-2 has all 4 styles.
- `ImagePlus2Icon` (`/fill-duo`) was a duplicate of `ImagePlusIcon`. It still works as a deprecated alias; switch to `ImagePlusIcon`.

### 1.0.2

- The npm page shows this Changelog. No code changes.

### 1.0.1

- README links to the upgrade guide. The npm page no longer links to the source repository, which is private. No code changes.

### 1.0.0

- New API with motion built in: every icon plays its own animation with `animate` (`hover`, `click`, `mount`, `loop`).
- `/fill-duo` is the new name of `/glyph-duo` (the old path still works).
- Upgrading from 0.x: https://healing-icons.vercel.app/docs/#upgrade

## Other formats

Plain SVG, animated SVG (CSS only) and Lottie JSON for every icon: see https://healing-icons.vercel.app/skill/
