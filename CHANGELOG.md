# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [7.9.0](https://github.com/dequelabs/cauldron/compare/v7.8.0...v7.9.0) (2026-12-03)


### Features

* **Table:** announce the new sort order when a header is sorted ([#2612](https://github.com/dequelabs/cauldron/issues/2612)) ([2ef6da7](https://github.com/dequelabs/cauldron/commit/2ef6da712d45abc0c395fd949dee3fc4895aa93d))


### Bug Fixes

* **styles:** resolve undefined gray-70 variable in dark topbar border ([#2564](https://github.com/dequelabs/cauldron/issues/2564)) ([3bc609b](https://github.com/dequelabs/cauldron/commit/3bc609bf02d52d5b792de71f1cb17aa947d7d30c))
* **Toast:** wrap long words so the toast fits a 320px viewport ([#2607](https://github.com/dequelabs/cauldron/issues/2607)) ([3189fb8](https://github.com/dequelabs/cauldron/commit/3189fb89a00df7242f04a58797cd0dd5a71eb056))

## [7.8.0](https://github.com/dequelabs/cauldron/compare/v7.7.0...v7.8.0) (2026-11-10)


### Features

* **TextField:** forward ref to the field, deprecate fieldRef ([#2575](https://github.com/dequelabs/cauldron/issues/2575)) ([608f71b](https://github.com/dequelabs/cauldron/commit/608f71b8b604e328315e666ea2f5630cb75cc48c))


### Bug Fixes

* **ActionList:** meet 4.5:1 contrast for hovered danger items ([#2582](https://github.com/dequelabs/cauldron/issues/2582)) ([fef8f6a](https://github.com/dequelabs/cauldron/commit/fef8f6a8cc29bbd905956783e032a534e1f996c7))
* add a Content Security Policy and security headers to the docs site ([#2585](https://github.com/dequelabs/cauldron/issues/2585)) ([f4013a2](https://github.com/dequelabs/cauldron/commit/f4013a2ab2284862b66f9d66f1627807847137db))
* **Notice:** only style the notice's own icon, not icons in children ([#2571](https://github.com/dequelabs/cauldron/issues/2571)) ([eb2a17d](https://github.com/dequelabs/cauldron/commit/eb2a17d1f202cb8758db575fc7029f6efcc7490e))
* **SkipLink:** keep the skip link inside narrow viewports with large text ([#2589](https://github.com/dequelabs/cauldron/issues/2589)) ([c59590b](https://github.com/dequelabs/cauldron/commit/c59590bfc3327db0493bf05ea1c2506d69a2d2fb))
* **Table:** use gray-40 for the row header border in bordered tables ([#2563](https://github.com/dequelabs/cauldron/issues/2563)) ([7cb56d7](https://github.com/dequelabs/cauldron/commit/7cb56d7f9c5d14e31ffa00f23348b693e5b180ed))
* **TextField:** derive error and description ids from id ([#2576](https://github.com/dequelabs/cauldron/issues/2576)) ([0955032](https://github.com/dequelabs/cauldron/commit/0955032f757aa49680bef9d321d4ec5c2a021aef))
* **TreeView:** make click, Space and Enter each select and run onAction ([#2520](https://github.com/dequelabs/cauldron/issues/2520)) ([17caea3](https://github.com/dequelabs/cauldron/commit/17caea31966877ed8ef2a7a09d2072a83ee3cdd8)), closes [#2519](https://github.com/dequelabs/cauldron/issues/2519) [#2519](https://github.com/dequelabs/cauldron/issues/2519)
* **useFocusTrap:** never wrap focus onto a tabindex="-1" element ([#2560](https://github.com/dequelabs/cauldron/issues/2560)) ([02bddc7](https://github.com/dequelabs/cauldron/commit/02bddc7064b24a2eb45ab490eb8681027c624892))

## [7.7.0](https://github.com/dequelabs/cauldron/compare/v7.6.0...v7.7.0) (2026-10-09)


### Features

* **TreeView:** add opt-in virtualization via a virtualized prop ([#2523](https://github.com/dequelabs/cauldron/issues/2523)) ([0419668](https://github.com/dequelabs/cauldron/commit/0419668f7bf086aa9f020ce546f9df6bce103388)), closes [#1290](https://github.com/dequelabs/cauldron/issues/1290) [dequelabs/axe-reports#3277](https://github.com/dequelabs/axe-reports/issues/3277)


### Bug Fixes

* **Accordion:** reset first and last child margins in accordion panel ([#2555](https://github.com/dequelabs/cauldron/issues/2555)) ([3fed54d](https://github.com/dequelabs/cauldron/commit/3fed54df53e7aa7a7a58d21acc6d35b8466e5598))
* **Accordion:** stop AccordionTrigger className replacing Accordion__trigger ([#2553](https://github.com/dequelabs/cauldron/issues/2553)) ([d064923](https://github.com/dequelabs/cauldron/commit/d064923e9e745b7e2123f7c24d9f3fbeb7283c48)), closes [#2480](https://github.com/dequelabs/cauldron/issues/2480)
* **Drawer:** scroll content taller than the viewport ([#2547](https://github.com/dequelabs/cauldron/issues/2547)) ([74b85fb](https://github.com/dequelabs/cauldron/commit/74b85fb13c90b5c65b015b4305ea2cb8f8ead107)), closes [#2546](https://github.com/dequelabs/cauldron/issues/2546)

## [7.6.0](https://github.com/dequelabs/cauldron/compare/v7.4.0...v7.6.0) (2026-09-22)


### Features

* add radius primitive tokens ([#2508](https://github.com/dequelabs/cauldron/issues/2508)) ([87bfe3d](https://github.com/dequelabs/cauldron/commit/87bfe3d6b8e55d78beaa6bd0b2397698d9bb52a6))
* **Panel:** use radius-12 for panel border radius ([#2510](https://github.com/dequelabs/cauldron/issues/2510)) ([34f4b96](https://github.com/dequelabs/cauldron/commit/34f4b96c34554b964fe76dd16edba4bbf20279b4))


### Bug Fixes

* **ActionList:** stop mirroring Listbox's active option ([#2515](https://github.com/dequelabs/cauldron/issues/2515)) ([792c4b8](https://github.com/dequelabs/cauldron/commit/792c4b8301a44c6466dd5426e8e3afc539b27d81)), closes [#2512](https://github.com/dequelabs/cauldron/issues/2512) [#2512](https://github.com/dequelabs/cauldron/issues/2512) [cauldron#2522](https://github.com/dequelabs/cauldron/issues/2522) [#2512](https://github.com/dequelabs/cauldron/issues/2512) [#2522](https://github.com/dequelabs/cauldron/issues/2522)
* allow gated docs preview to check out approved fork code ([#2530](https://github.com/dequelabs/cauldron/issues/2530)) ([2ded826](https://github.com/dequelabs/cauldron/commit/2ded826e0711a2553faa9ed3c99020656f3544d0))
* **AnchoredOverlay:** only track element resizes while open ([#2525](https://github.com/dequelabs/cauldron/issues/2525)) ([cacd23d](https://github.com/dequelabs/cauldron/commit/cacd23dd967aa03d06fce5d40669947c7f953c16))
* **Dialog:** make scrollable content keyboard accessible ([#2524](https://github.com/dequelabs/cauldron/issues/2524)) ([b12b751](https://github.com/dequelabs/cauldron/commit/b12b75182ef2f11106457e330c3e297286d1f80d))
* **Panel:** round content that sits on a panel's corners ([#2531](https://github.com/dequelabs/cauldron/issues/2531)) ([37db380](https://github.com/dequelabs/cauldron/commit/37db38015518d2fbb942b83f9bd9646f8dd9baad))
* screen reader announcing submenu items as part of the menu name ([#2506](https://github.com/dequelabs/cauldron/issues/2506)) ([f0c9b61](https://github.com/dequelabs/cauldron/commit/f0c9b61ce05dd7e45f4f06c9203e915631857275))
* **Table:** round edge cells when the container publishes a corner ([#2532](https://github.com/dequelabs/cauldron/issues/2532)) ([1f6a344](https://github.com/dequelabs/cauldron/commit/1f6a34455b4ceb6309f2100b725b68dba26cf235))

## [7.5.0](https://github.com/dequelabs/cauldron/compare/v7.4.0...v7.5.0) (2026-08-20)


### Features

* add radius primitive tokens ([#2508](https://github.com/dequelabs/cauldron/issues/2508)) ([87bfe3d](https://github.com/dequelabs/cauldron/commit/87bfe3d6b8e55d78beaa6bd0b2397698d9bb52a6))
* **Panel:** use radius-12 for panel border radius ([#2510](https://github.com/dequelabs/cauldron/issues/2510)) ([34f4b96](https://github.com/dequelabs/cauldron/commit/34f4b96c34554b964fe76dd16edba4bbf20279b4))


### Bug Fixes

* screen reader announcing submenu items as part of the menu name ([#2506](https://github.com/dequelabs/cauldron/issues/2506)) ([f0c9b61](https://github.com/dequelabs/cauldron/commit/f0c9b61ce05dd7e45f4f06c9203e915631857275))

## [7.4.0](https://github.com/dequelabs/cauldron/compare/v7.3.0...v7.4.0) (2026-07-29)


### Features

* **Notice:** notice colors redesign ([#2489](https://github.com/dequelabs/cauldron/issues/2489)) ([588f140](https://github.com/dequelabs/cauldron/commit/588f1404a053e2c60b6ca916f23a98d292d20852))


### Bug Fixes

* **react:** guard ThemeProvider default context against undefined document ([#2478](https://github.com/dequelabs/cauldron/issues/2478)) ([ae70b3c](https://github.com/dequelabs/cauldron/commit/ae70b3cac8ff882fccf484d74323e0189b249132)), closes [#1328](https://github.com/dequelabs/cauldron/issues/1328)

## [7.3.0](https://github.com/dequelabs/cauldron/compare/v7.2.0...v7.3.0) (2026-07-14)


### Features

* **MetadataList:** add MetadataList component ([#2464](https://github.com/dequelabs/cauldron/issues/2464)) ([ef3abd5](https://github.com/dequelabs/cauldron/commit/ef3abd529410b7916f06e62d4f92a0bac6eef87b))
* update panel radius ([#2461](https://github.com/dequelabs/cauldron/issues/2461)) ([3037354](https://github.com/dequelabs/cauldron/commit/30373540698c5e46ea18a689f679ef243794909f)), closes [#1814](https://github.com/dequelabs/cauldron/issues/1814)
* update table styles ([#2459](https://github.com/dequelabs/cauldron/issues/2459)) ([daef3e1](https://github.com/dequelabs/cauldron/commit/daef3e17a5939fb2ac88598d828c65b5bcce2bf5)), closes [#2458](https://github.com/dequelabs/cauldron/issues/2458)


### Bug Fixes

* **ActionMenu:** parameterize trigger element type ([#2460](https://github.com/dequelabs/cauldron/issues/2460)) ([34f477f](https://github.com/dequelabs/cauldron/commit/34f477ff4cfd0234243802ed8eda980c9ab83e99)), closes [#2449](https://github.com/dequelabs/cauldron/issues/2449) [#2449](https://github.com/dequelabs/cauldron/issues/2449)
* **styles:** restore dark-theme border for Panel and Code ([#2470](https://github.com/dequelabs/cauldron/issues/2470)) ([22ddc1b](https://github.com/dequelabs/cauldron/commit/22ddc1b02b9637980b3e315757441619f6eeae46)), closes [#2287](https://github.com/dequelabs/cauldron/issues/2287) [#2469](https://github.com/dequelabs/cauldron/issues/2469)

## [7.2.0](https://github.com/dequelabs/cauldron/compare/v7.1.0...v7.2.0) (2026-06-25)


### Features

* add figma connect, IconButton figma file ([#2370](https://github.com/dequelabs/cauldron/issues/2370)) ([0a8faa9](https://github.com/dequelabs/cauldron/commit/0a8faa90322236a7c83f898b1f202025d5ffe70f))
* add Storybook served at /storybook on the docs site ([#2384](https://github.com/dequelabs/cauldron/issues/2384)) ([383b892](https://github.com/dequelabs/cauldron/commit/383b8920c2fe3fd1cc7beda2e402849c324c342a))
* connect components to Figma (batch 1/5) ([#2375](https://github.com/dequelabs/cauldron/issues/2375)) ([ab18b9c](https://github.com/dequelabs/cauldron/commit/ab18b9c59eff130cf4af9d16172ecbc6104a02a2)), closes [#2373](https://github.com/dequelabs/cauldron/issues/2373)
* **Icon:** update star icon and add star-outline icon ([#2454](https://github.com/dequelabs/cauldron/issues/2454)) ([062b090](https://github.com/dequelabs/cauldron/commit/062b0906a03d18b4c9dffaee22b98c34dcbab78a))
* **TreeView:** cascading selection (cascadeSelect / cascadeDeselect) and disabled nodes ([#2427](https://github.com/dequelabs/cauldron/issues/2427)) ([d6d4478](https://github.com/dequelabs/cauldron/commit/d6d447890123f45adb8ce882ba1fd8c802242404)), closes [#2419](https://github.com/dequelabs/cauldron/issues/2419)


### Bug Fixes

* **ci:** pass --no-git-checks to pnpm version in canary publishes ([#2431](https://github.com/dequelabs/cauldron/issues/2431)) ([79522fc](https://github.com/dequelabs/cauldron/commit/79522fc15aa1c04b68454db6f8b81e5d3aea080c))
* **ci:** read canary version from package.json directly ([#2416](https://github.com/dequelabs/cauldron/issues/2416)) ([7bc2199](https://github.com/dequelabs/cauldron/commit/7bc21991095a24416fde5c78cef0c4dbaa006f78))
* **ClickOutsideListener:** avoid React 19 element.ref deprecation warning ([#2403](https://github.com/dequelabs/cauldron/issues/2403)) ([4271d96](https://github.com/dequelabs/cauldron/commit/4271d962f20cfd2871c1909507bc8b56b1ad70fe))
* **Combobox:** preserve active descendant after deselecting in multiselect ([#2382](https://github.com/dequelabs/cauldron/issues/2382)) ([63bb41a](https://github.com/dequelabs/cauldron/commit/63bb41ac6f1c7bbd3e7afa87d4ed51624064083e)), closes [#2367](https://github.com/dequelabs/cauldron/issues/2367)
* **docs:** use `title` frontmatter on PageHeader and SectionHeader docs pages ([#2394](https://github.com/dequelabs/cauldron/issues/2394)) ([d650efc](https://github.com/dequelabs/cauldron/commit/d650efcca68183f022c556198951163e3665197f))
* **docs:** use named minimatch import ([#2433](https://github.com/dequelabs/cauldron/issues/2433)) ([8284d94](https://github.com/dequelabs/cauldron/commit/8284d9464ff89aa7a509c3d9c06e19733ba5eb6d)), closes [#2417](https://github.com/dequelabs/cauldron/issues/2417)
* **figma:** make Notice body dynamic in Code Connect ([#2391](https://github.com/dequelabs/cauldron/issues/2391)) ([c367e9d](https://github.com/dequelabs/cauldron/commit/c367e9d4b3134aa41a6289d6bdee5cee68362a24))
* **Listbox:** improve typing for ListBox ([#2310](https://github.com/dequelabs/cauldron/issues/2310)) ([df3401c](https://github.com/dequelabs/cauldron/commit/df3401c2dc15419eb52378edaa19e8070982b28e))
* **MenuBar:** replace soon-to-be-removed findDOMNode with ref ([#2368](https://github.com/dequelabs/cauldron/issues/2368)) ([07abf03](https://github.com/dequelabs/cauldron/commit/07abf03d7e9603471fe77835d632cef2ad57f017))
* **MenuItem:** make defaulted props optional in MenuItemProps ([#2450](https://github.com/dequelabs/cauldron/issues/2450)) ([038917f](https://github.com/dequelabs/cauldron/commit/038917f61d2ff77ac2416a79c6d835b136db4f78)), closes [#2448](https://github.com/dequelabs/cauldron/issues/2448)
* replace innerText usage with textContent ([#2397](https://github.com/dequelabs/cauldron/issues/2397)) ([ee30df1](https://github.com/dequelabs/cauldron/commit/ee30df1725beb1f1bcb93fbf54934b5be4ac0ecd))
* resolve infinite update loop in ActionMenu after React 19 upgrade ([#2414](https://github.com/dequelabs/cauldron/issues/2414)) ([b914451](https://github.com/dequelabs/cauldron/commit/b914451f2bc6ebea20f21fe49ef93c0580d7e66c))
* **styles:** correct misspelled --accent-primary-disabled var ([#2387](https://github.com/dequelabs/cauldron/issues/2387)) ([1107761](https://github.com/dequelabs/cauldron/commit/1107761fe9e8e02fef8c5cd5dd5d59e60937372b)), closes [#78a6d8](https://github.com/dequelabs/cauldron/issues/78a6d8)
* typescript useref type errors for react 19 ([#2396](https://github.com/dequelabs/cauldron/issues/2396)) ([2ada12a](https://github.com/dequelabs/cauldron/commit/2ada12a9f642fc854d3714130db6ee2a3f695be0))

## [7.1.0](https://github.com/dequelabs/cauldron/compare/v7.0.0...v7.1.0) (2026-05-08)


### Features

* tree view component ([#2322](https://github.com/dequelabs/cauldron/issues/2322)) ([41da3cc](https://github.com/dequelabs/cauldron/commit/41da3cc388b7c67558e7c5475bcc41b6eefb7738))


### Bug Fixes

* **Tooltip:** cancel hide timeout on unmount ([#2350](https://github.com/dequelabs/cauldron/issues/2350)) ([34834ec](https://github.com/dequelabs/cauldron/commit/34834ec55dd7a14e2daae09c5c894cef314fe7ff))
* useSharedRef stale reference after unmount ([#2361](https://github.com/dequelabs/cauldron/issues/2361)) ([4aff60c](https://github.com/dequelabs/cauldron/commit/4aff60c823eaad379ab1ddc871abded90a221232))

## [7.0.0](https://github.com/dequelabs/cauldron/compare/v6.27.0...v7.0.0) (2026-05-04)


### ⚠ BREAKING CHANGES

* **IconButton:** The deprecated `tooltipPlacement`, `tooltipVariant`,
and `tooltipPortal` props have been removed from `IconButton`. Use
`tooltipProps.placement`, `tooltipProps.variant`, and
`tooltipProps.portal` instead.

### Features

* add size option for Tag Buttons ([#2305](https://github.com/dequelabs/cauldron/issues/2305)) ([f060340](https://github.com/dequelabs/cauldron/commit/f0603405afb9eb1adec89020ebba7f1d6c9a8445))
* **IconButton:** remove deprecated tooltip props ([#2339](https://github.com/dequelabs/cauldron/issues/2339)) ([b5fbb03](https://github.com/dequelabs/cauldron/commit/b5fbb03dd80c48632ca5af9ccde8f739be1ab0bc))


### Bug Fixes

* **Combobox:** add aria attributes on error ([#2327](https://github.com/dequelabs/cauldron/issues/2327)) ([0f50070](https://github.com/dequelabs/cauldron/commit/0f500709c86c40a2e05296627dca0a1db5846a48))
* make scrollable modal a separate prop rather than the default ([#2314](https://github.com/dequelabs/cauldron/issues/2314)) ([a988b4a](https://github.com/dequelabs/cauldron/commit/a988b4aeded69b256b4397e5b0f0ae8109b7c97a))
* remove unneeded autoprefixer comments ([#2344](https://github.com/dequelabs/cauldron/issues/2344)) ([06fc145](https://github.com/dequelabs/cauldron/commit/06fc1451520c02b831d3c3de1b9e580a20230d93))
* **select:** update default inital styling of required selects ([#2311](https://github.com/dequelabs/cauldron/issues/2311)) ([d9a1f64](https://github.com/dequelabs/cauldron/commit/d9a1f647d09d71380bb56bedaef3aff5b29ed13d))
* **skip-link:** align caret icon inside skip link panel ([#2326](https://github.com/dequelabs/cauldron/issues/2326)) ([67deaa1](https://github.com/dequelabs/cauldron/commit/67deaa1178879a76d01f6434867c7d5cc951d339))
* **styles:** reduce dialog vertical offset ([#2351](https://github.com/dequelabs/cauldron/issues/2351)) ([47b1146](https://github.com/dequelabs/cauldron/commit/47b11469cba24779f7434feaff1c79f496bf14a6))
* **styles:** replace max-width with width on Link with Icon ([#2303](https://github.com/dequelabs/cauldron/issues/2303)) ([2c4ec65](https://github.com/dequelabs/cauldron/commit/2c4ec65c074faa9687fb8e2737745947b44be133))
* **TableHeader:** remove sort announcement props as no needed and update aria-sort handling ([#2291](https://github.com/dequelabs/cauldron/issues/2291)) ([d1a317e](https://github.com/dequelabs/cauldron/commit/d1a317ed62fdd8b40faa18181af66a28a36d5299)), closes [#2319](https://github.com/dequelabs/cauldron/issues/2319)
* **Toast:** add overflow for long text ([#2346](https://github.com/dequelabs/cauldron/issues/2346)) ([7fd2f1e](https://github.com/dequelabs/cauldron/commit/7fd2f1e5074a4993cd139d8530d229754331d4c1))

## [6.27.0](https://github.com/dequelabs/cauldron/compare/v6.26.0...v6.27.0) (2026-04-09)


### ⚠ BREAKING CHANGES

* changed headers to adopt font family

## Summary

This PR makes Cauldron components customizable enough that consumers in constrained viewports (e.g. browser DevTools panels) can adapt sizing, positioning, layout, and theming **without targeting internal class names**. It does this via three complementary mechanisms:

1. **Expanded CSS custom property coverage** — hardcoded values in 17 component stylesheets are replaced with CSS custom properties (with identical defaults), enabling override via variable cascading
2. **A new `cauldron--density-compact` preset class** — bundles compact-appropriate values in a single opt-in class, similar to `cauldron--theme-dark` for theming
3. **Dark theme fixes** — resolves gaps in Cauldron's dark theme that consumers were patching externally


### Backwards compatibility

- All new CSS custom properties have defaults equal to the previously hardcoded values — zero visual change for existing consumers
- The `cauldron--density-compact` class is opt-in; only takes effect when explicitly added
- The ProgressBar `thin` prop is additive (new boolean prop, no changes to existing API)

## Changes by category

### New CSS custom properties per component

| Component | New variables |
|-----------|--------------|
| **TopBar** | `--top-bar-position`, `--top-bar-padding-inline-start`, `--top-bar-menu-flex`, `--top-bar-button-max-width`, `--top-bar-button-flex-direction`, `--top-bar-button-font-size`, `--top-bar-item-padding`, `--top-bar-border-bottom` |
| **Tabs** | `--tab-height`, `--tab-font-size`, `--tab-flex`, `--tabpanel-border`, `--tabs-horizontal-border-bottom`, `--tabs-width` |
| **Dialog** | `--dialog-content-line-height`, `--dialog-z-index`, `--dialog-header-padding`, `--dialog-header-border`, `--dialog-content-padding`, `--dialog-footer-padding`, `--dialog-footer-border` |
| **ProgressBar** | `--progress-bar-padding`, `--progress-bar-border-radius`, `--progress-bar-fill-height`, `--progress-bar-fill-border-radius`, `--progress-bar-fill-min-width` |
| **Accordion** | `--accordion-trigger-padding`, `--accordion-trigger-text-decoration` |
| **Toast** | `--toast-position`, `--toast-list-margin-left` |
| **OptionsMenu** | `--options-menu-width`, `--options-menu-item-font-size` |
| **Panel** | `--panel-border`, `--panel-box-shadow` |
| **Select** | `--select-width`, `--field-select-max-width`, `--field-select-margin-bottom` |
| **ExpandCollapse** | `--expandcollapse-trigger-icon-offset` |
| **Combobox** | `--combobox-arrow-color` |
| **Code** | `--code-display`, `--code-padding`, `--code-border`, `--code-margin` |
| **Tag** | `--tag-margin` |
| **IconButton** | `--icon-button-hover-shadow-primary`, `--icon-button-hover-shadow-secondary`, `--icon-button-hover-shadow-error` |
| **Headings** (base.css) | `--heading-text-color`, `--heading-font-family` |
| **Layout** | `--layout-dark-color` (via fallback) |
| **Button** | `--button-adjacent-spacing`, `.ButtonGroup` class |
| **Notice** | `--notice-padding` (via fallback) |
| **Link** | `--link-padding` (via fallback) |
| **Stepper** | Uses existing `--step-*` variables (no new ones needed) |

### New file: `packages/styles/density.css`

A `cauldron--density-compact` class that sets component variables to compact-appropriate values. Usage:

```html
<body class="cauldron--theme-dark cauldron--density-compact">
```

Includes compact Code display (inline, no border), TopBar vertical button layout, and text link padding restoration via `:has()`.

### Dark theme fixes

- **Dialog**: dark border compensation padding, dark Alert colors, checkbox/radio checked icon in Dialogs
- **Tabs**: `--tabs-horizontal-border-bottom` re-resolved in dark theme to pick up dark border color
- **TopBar**: dark border-bottom moved to variable
- **Combobox**: arrow color in dark theme
- **IconButton**: hover shadows extracted to variables, dark theme rule blocks consolidated

### ProgressBar `thin` variant

New `thin?: boolean` prop with tests.

### ButtonGroup gap layout

### Features

* create a density-compact preset ([#2287](https://github.com/dequelabs/cauldron/issues/2287)) ([c30b80b](https://github.com/dequelabs/cauldron/commit/c30b80bc5bc8f86e2148432738a9eb39fff41165)), closes [#1944](https://github.com/dequelabs/cauldron/issues/1944) [dequelabs/axe-extension#7854](https://github.com/dequelabs/axe-extension/issues/7854)


### Bug Fixes

* **RadioGroup:** prevent radio buttons from becoming unselectable after re-render ([#2296](https://github.com/dequelabs/cauldron/issues/2296)) ([aae50b7](https://github.com/dequelabs/cauldron/commit/aae50b7a9acef9c22780bb77796c2aee47230d5c))
* remove default ul style from Toast component ([#2293](https://github.com/dequelabs/cauldron/issues/2293)) ([47be5d8](https://github.com/dequelabs/cauldron/commit/47be5d8972f86988b75031a2148f29d804310987))
* remove expand collapse trigger icon styles ([#2306](https://github.com/dequelabs/cauldron/issues/2306)) ([8801805](https://github.com/dequelabs/cauldron/commit/880180514d23f79cb2fcaff329dd5f5341b9700e))
* remove margin added to code component ([#2312](https://github.com/dequelabs/cauldron/issues/2312)) ([a71356d](https://github.com/dequelabs/cauldron/commit/a71356d9a94997c123ef1dcb090b29b0247f9385))
* remove progress bar thin styles from density.css ([#2307](https://github.com/dequelabs/cauldron/issues/2307)) ([81f8b9a](https://github.com/dequelabs/cauldron/commit/81f8b9a8b13d1d6afb20d2a732639cf1bac59caf))
* rename button gap var and remove button group css ([#2313](https://github.com/dequelabs/cauldron/issues/2313)) ([99048cb](https://github.com/dequelabs/cauldron/commit/99048cbddcd14c906d211c97e6ccce253c2b117d)), closes [#1944](https://github.com/dequelabs/cauldron/issues/1944)
* revert dialog Field styles and z-index from density preset ([#2316](https://github.com/dequelabs/cauldron/issues/2316)) ([bd48a98](https://github.com/dequelabs/cauldron/commit/bd48a98588e25a0bd59cb901e362fd42a91f8efd))
* revert font-family on heading elements ([#2315](https://github.com/dequelabs/cauldron/issues/2315)) ([290ddae](https://github.com/dequelabs/cauldron/commit/290ddaeb3622149a28c2f939e75c69f9c16f0b97))
* update tab-panel-border variable naming ([#2292](https://github.com/dequelabs/cauldron/issues/2292)) ([57a1d2f](https://github.com/dequelabs/cauldron/commit/57a1d2f74a8abbd261e7db61191bb9cf00e81d7e))

## [6.26.0](https://github.com/dequelabs/cauldron/compare/v6.25.3...v6.26.0) (2026-03-19)


### Features

* add pause icon ([#2270](https://github.com/dequelabs/cauldron/issues/2270)) ([6484df9](https://github.com/dequelabs/cauldron/commit/6484df9dec93955bcf6a446e29b8ba31d71c0be9))


### Bug Fixes

* **ActionMenu:** correct action menu scrolling on open ([#2248](https://github.com/dequelabs/cauldron/issues/2248)) ([779e73a](https://github.com/dequelabs/cauldron/commit/779e73ac98ab7e222a77f955566a2d00003276e5))
* href in ActionListLinkItem not working inside TopBar+ActionMenu ([#2256](https://github.com/dequelabs/cauldron/issues/2256)) ([5fbe41d](https://github.com/dequelabs/cauldron/commit/5fbe41dc3a4533b851e0d49d60b7cace577a2aaf))
* **styles:** introduce modal max-height ([#2249](https://github.com/dequelabs/cauldron/issues/2249)) ([7391493](https://github.com/dequelabs/cauldron/commit/7391493eb51bfa5a177af6d6505d41c39e0d073b))
* sync danger & danger-secondary variant disabled state ([#2272](https://github.com/dequelabs/cauldron/issues/2272)) ([15a57da](https://github.com/dequelabs/cauldron/commit/15a57daee39ca17550bd91d01d757653d9842ad1))

### [6.25.3](https://github.com/dequelabs/cauldron/compare/v6.25.2...v6.25.3) (2026-02-23)


### Bug Fixes

* **Link:** remove `align-self` for link with icon ([#2247](https://github.com/dequelabs/cauldron/issues/2247)) ([15ef8b2](https://github.com/dequelabs/cauldron/commit/15ef8b20fc999db61a335a69bc170fc6f8107362))

### [6.25.2](https://github.com/dequelabs/cauldron/compare/v6.25.1...v6.25.2) (2026-02-06)


### Bug Fixes

* remove dialog close button warning for prop-based dialogs ([#2228](https://github.com/dequelabs/cauldron/issues/2228)) ([e96faec](https://github.com/dequelabs/cauldron/commit/e96faec4a4194dd156a305b24ce32593aeb21c3d))

### [6.25.1](https://github.com/dequelabs/cauldron/compare/v6.25.0...v6.25.1) (2026-02-05)


### Bug Fixes

* prevent button text wrapping using max-content for button min-width ([#2214](https://github.com/dequelabs/cauldron/issues/2214)) ([f92cb92](https://github.com/dequelabs/cauldron/commit/f92cb92b40f72ecde361f3a9ef30e21a63e21f3c))
* **react:** remove false ellipsis when text fits in Chrome ([#2206](https://github.com/dequelabs/cauldron/issues/2206)) ([fedc13a](https://github.com/dequelabs/cauldron/commit/fedc13a23354c4609da2ced2530d6fcc0855ca18))
* **styles:** Fixed `Link` component with Icon to stretch inside flex container ([#2205](https://github.com/dequelabs/cauldron/issues/2205)) ([30b64b1](https://github.com/dequelabs/cauldron/commit/30b64b1d2a7faa4249e28784aaaac19805195ddc))
* top bar with action menu incorrect div[role=presentation] ([#2204](https://github.com/dequelabs/cauldron/issues/2204)) ([bc36343](https://github.com/dequelabs/cauldron/commit/bc36343e5277ec42212d439f4a2d9ace46c3b6b5))

## [6.25.0](https://github.com/dequelabs/cauldron/compare/v6.24.0...v6.25.0) (2026-01-27)


### Features

* support fully custom header markup in Dialog/Modal ([#2213](https://github.com/dequelabs/cauldron/issues/2213)) ([65176d9](https://github.com/dequelabs/cauldron/commit/65176d96d8f2ce917868db51bc4d6526d0ac1578))

## [6.24.0](https://github.com/dequelabs/cauldron/compare/v6.23.3...v6.24.0) (2026-01-26)


### Features

* **react:** add `TableHeader` visual cell variant ([#2196](https://github.com/dequelabs/cauldron/issues/2196)) ([dda8f64](https://github.com/dequelabs/cauldron/commit/dda8f64d355189702f631c568c4211ad05d5bfca))


### Bug Fixes

* combobox double tab ([#2208](https://github.com/dequelabs/cauldron/issues/2208)) ([9388747](https://github.com/dequelabs/cauldron/commit/9388747c67ba1adaabd56e45d34150ab95030086))

### [6.23.3](https://github.com/dequelabs/cauldron/compare/v6.23.2...v6.23.3) (2026-01-19)


### Bug Fixes

* **styles:** add word-break for `SectionHeader` ([#2197](https://github.com/dequelabs/cauldron/issues/2197)) ([5ab3d80](https://github.com/dequelabs/cauldron/commit/5ab3d80643fe68db845ba43803e93f331cf025c7))

### [6.23.2](https://github.com/dequelabs/cauldron/compare/v6.23.1...v6.23.2) (2026-01-16)


### Bug Fixes

* **styles:** add word-break for `PageHeader`, `Dialog` overline ([#2192](https://github.com/dequelabs/cauldron/issues/2192)) ([76795b6](https://github.com/dequelabs/cauldron/commit/76795b6c81fb2d2028b9be3086abd14ed3c86124))

### [6.23.1](https://github.com/dequelabs/cauldron/compare/v6.23.0...v6.23.1) (2025-10-28)


### Bug Fixes

* apply styling amendments to the `SectionHeader` component ([#2158](https://github.com/dequelabs/cauldron/issues/2158)) ([3fec7de](https://github.com/dequelabs/cauldron/commit/3fec7deeb8b4eeb47f349210c925cf1190de985d))
* top bar item with action menu screen reader + focus behavior ([#2148](https://github.com/dequelabs/cauldron/issues/2148)) ([bdaeb6d](https://github.com/dequelabs/cauldron/commit/bdaeb6db45bad810edcadb0462a15a107f404f1a))

## [6.23.0](https://github.com/dequelabs/cauldron/compare/v6.22.3...v6.23.0) (2025-10-20)


### Features

* **react:** add mnemonic typeahead for ActionList ([#2088](https://github.com/dequelabs/cauldron/issues/2088)) ([e0adb4a](https://github.com/dequelabs/cauldron/commit/e0adb4ad80b476f9a70b1d6d7bee56546d29863a))


### Bug Fixes

* **react:** prevent AnchoredOverlays from overflowing top boundaries ([#2147](https://github.com/dequelabs/cauldron/issues/2147)) ([d80b6b6](https://github.com/dequelabs/cauldron/commit/d80b6b65d8515aafb2e1416af8ca17216d5e8307))

### [6.22.3](https://github.com/dequelabs/cauldron/compare/v6.22.2...v6.22.3) (2025-10-14)


### Bug Fixes

* **styles:** use correct heading sizes for page/section headings ([#2135](https://github.com/dequelabs/cauldron/issues/2135)) ([c5d2165](https://github.com/dequelabs/cauldron/commit/c5d21652f729ace292725226bd5affa0b72b86ac))

### [6.22.2](https://github.com/dequelabs/cauldron/compare/v6.22.1...v6.22.2) (2025-09-24)


### Bug Fixes

* **styles:** move ActionMenu to top most z-index layer ([#2114](https://github.com/dequelabs/cauldron/issues/2114)) ([25823d5](https://github.com/dequelabs/cauldron/commit/25823d52b8130dc0c5cdbdcb78aac2a736104c21))

### [6.22.1](https://github.com/dequelabs/cauldron/compare/v6.22.0...v6.22.1) (2025-09-22)


### Bug Fixes

* **styles:** limit the default max-width of action menus to 31rem ([#2102](https://github.com/dequelabs/cauldron/issues/2102)) ([bbde2c7](https://github.com/dequelabs/cauldron/commit/bbde2c7eb7da0a51f48fb7f1a730bf5f71396549))
* **style:** update tab panel background colors for light and dark themes ([#2101](https://github.com/dequelabs/cauldron/issues/2101)) ([a2c25cd](https://github.com/dequelabs/cauldron/commit/a2c25cdbd183f18a3086d7a8b2967c88956d2972))

## [6.22.0](https://github.com/dequelabs/cauldron/compare/v6.21.0...v6.22.0) (2025-09-03)


### Features

* **react,styles:** add danger and danger-secondary Button variants ([#2074](https://github.com/dequelabs/cauldron/issues/2074)) ([d94b37f](https://github.com/dequelabs/cauldron/commit/d94b37f63152799ce3d0594775212620a45d5f95))
* **react,styles:** add danger variant to ActionListItem ([#2076](https://github.com/dequelabs/cauldron/issues/2076)) ([d9ea0f2](https://github.com/dequelabs/cauldron/commit/d9ea0f2de8fea695405ce0e821e99e37bcf340ec))


### Bug Fixes

* **react:** fix a11y issue where selected listbox options did not fire click handlers ([#2087](https://github.com/dequelabs/cauldron/issues/2087)) ([52118e5](https://github.com/dequelabs/cauldron/commit/52118e5ac93092596678548d4040e2fd6214625e))
* **styles:** set default max-height of action menus to prevent excessive overflow ([#2081](https://github.com/dequelabs/cauldron/issues/2081)) ([dd771e4](https://github.com/dequelabs/cauldron/commit/dd771e482ae4ea2911f2763d2a14ea3dd60d22e0))

## [6.21.0](https://github.com/dequelabs/cauldron/compare/v6.20.2...v6.21.0) (2025-08-19)


### Features

* add optional description to combobox ([#2042](https://github.com/dequelabs/cauldron/issues/2042)) ([fdaa983](https://github.com/dequelabs/cauldron/commit/fdaa98318974b8331f0e6e6fe854c2291dc29b8e))
* deprecate filter-solid, map new icon using filter ([#2058](https://github.com/dequelabs/cauldron/issues/2058)) ([1fcbfce](https://github.com/dequelabs/cauldron/commit/1fcbfce28fecd38b235b134e62148cb7f53aa58a))


### Bug Fixes

* **a11y:** adjust tooltip alignment to change placement in smaller viewports ([#2053](https://github.com/dequelabs/cauldron/issues/2053)) ([82effd8](https://github.com/dequelabs/cauldron/commit/82effd86460d48f604f55236008112c6eeb9f9ad))
* **react:** use floating-ui ref for anchored overlay to help prevent overlay flicker ([#2041](https://github.com/dequelabs/cauldron/issues/2041)) ([d985ed7](https://github.com/dequelabs/cauldron/commit/d985ed72b148d58a6031ddb52dd5aed5ecbbc426))
* remove passthrough key property in ActionListLinkItem ([#2052](https://github.com/dequelabs/cauldron/issues/2052)) ([a840027](https://github.com/dequelabs/cauldron/commit/a840027b0ba6db3a5754ca34c3751ccac3fd5ce6))
* render AnchoredOverlay always to get correct floating ([#1997](https://github.com/dequelabs/cauldron/issues/1997)) ([72846ff](https://github.com/dequelabs/cauldron/commit/72846ff61d0b493e958132fa8fc51349d8483669))
* update useIntersectionRef to observer refs correctly ([#1986](https://github.com/dequelabs/cauldron/issues/1986)) ([1acc4c9](https://github.com/dequelabs/cauldron/commit/1acc4c90126f17da8142349853b1470996131e9b)), closes [#1977](https://github.com/dequelabs/cauldron/issues/1977)

### [6.20.2](https://github.com/dequelabs/cauldron/compare/v6.20.1...v6.20.2) (2025-07-22)


### Bug Fixes

* **styles:** use correct overflow value for description list ([#2031](https://github.com/dequelabs/cauldron/issues/2031)) ([42101ef](https://github.com/dequelabs/cauldron/commit/42101ef7679555bc4fee26db70a34447c28e7a6d))

### [6.20.1](https://github.com/dequelabs/cauldron/compare/v6.20.0...v6.20.1) (2025-07-16)


### Bug Fixes

* **a11y:** fix focus issue when focusable item is contained within a collapsed description list ([#2025](https://github.com/dequelabs/cauldron/issues/2025)) ([c58902b](https://github.com/dequelabs/cauldron/commit/c58902be8a94149fa1f1b28051e6a78f439b3627))
* correct table header alignment for sortable columns ([#2021](https://github.com/dequelabs/cauldron/issues/2021)) ([c197d1e](https://github.com/dequelabs/cauldron/commit/c197d1e331519d86c05d2e5359f9043ebbb17971)), closes [#1991](https://github.com/dequelabs/cauldron/issues/1991)

## [6.20.0](https://github.com/dequelabs/cauldron/compare/v6.19.0...v6.20.0) (2025-07-15)


### Features

* **react:** remove icon from ImpactBadge ([#2019](https://github.com/dequelabs/cauldron/issues/2019)) ([abc96db](https://github.com/dequelabs/cauldron/commit/abc96db6f05e266457ccca23a2b0f83fd879f1ee))

## [6.19.0](https://github.com/dequelabs/cauldron/compare/v6.18.5...v6.19.0) (2025-07-07)


### Features

* **react, styles:** added optional description property for Select ([#1987](https://github.com/dequelabs/cauldron/issues/1987)) ([d6a6e97](https://github.com/dequelabs/cauldron/commit/d6a6e97dbf8ff107034669d4cbba236833a3db56))
* **react, styles:** added optional description property for TextField ([#1988](https://github.com/dequelabs/cauldron/issues/1988)) ([8ef34e8](https://github.com/dequelabs/cauldron/commit/8ef34e810db3770ba5671cb77ceac7b1bf544ebf))


### Bug Fixes

* **styles:** fix specificity with icon behaviors inside of links ([#1971](https://github.com/dequelabs/cauldron/issues/1971)) ([1457368](https://github.com/dequelabs/cauldron/commit/1457368bffb37bfc703a56bde0e0506c5e34d899))

### [6.18.5](https://github.com/dequelabs/cauldron/compare/v6.18.4...v6.18.5) (2025-06-30)


### Bug Fixes

* improve keyboard focus behavior of ActionListLinkItems in TopBar ([#1995](https://github.com/dequelabs/cauldron/issues/1995)) ([611629a](https://github.com/dequelabs/cauldron/commit/611629aee0feccacffce01d9e5d3cf327bb5518b)), closes [#1993](https://github.com/dequelabs/cauldron/issues/1993)

### [6.18.4](https://github.com/dequelabs/cauldron/compare/v6.18.3...v6.18.4) (2025-06-17)


### Bug Fixes

* **styles:** apply overflow hidden for DescriptionList to contain overflow items ([#1976](https://github.com/dequelabs/cauldron/issues/1976)) ([5121592](https://github.com/dequelabs/cauldron/commit/5121592b03135029990824b4e81bce0863378a67))

### [6.18.3](https://github.com/dequelabs/cauldron/compare/v6.18.2...v6.18.3) (2025-06-10)


### Bug Fixes

* **react:** fix incorrect tabstop when using ActionLinkItem inside of ActionMenu ([#1969](https://github.com/dequelabs/cauldron/issues/1969)) ([fe38517](https://github.com/dequelabs/cauldron/commit/fe3851736709db1dda854dcfd70e0d5a533f9812))

### [6.18.2](https://github.com/dequelabs/cauldron/compare/v6.18.1...v6.18.2) (2025-06-05)


### Bug Fixes

* **react:** support ActionMenu within TopBar ([#1916](https://github.com/dequelabs/cauldron/issues/1916)) ([cad74a2](https://github.com/dequelabs/cauldron/commit/cad74a2e30e162767a0afcdb21639e5a76bfa74e))

### [6.18.1](https://github.com/dequelabs/cauldron/compare/v6.18.0...v6.18.1) (2025-05-29)


### Bug Fixes

* **react:** fix overflow callback not being called for TextEllipsis when tooltip is hidden ([#1954](https://github.com/dequelabs/cauldron/issues/1954)) ([b31fcc8](https://github.com/dequelabs/cauldron/commit/b31fcc8ed5f6e8950fbc486ba6a4abd981ca4d12))

## [6.18.0](https://github.com/dequelabs/cauldron/compare/v6.17.1...v6.18.0) (2025-05-29)


### Features

* **react:** add onOverflowChange callback to TextEllipsis ([#1946](https://github.com/dequelabs/cauldron/issues/1946)) ([c11936e](https://github.com/dequelabs/cauldron/commit/c11936e5c885f62af789c5021e23fea274ce0230))
* **react:** add support to render AnchoredOverlay with a portal ([#1935](https://github.com/dequelabs/cauldron/issues/1935)) ([82f455c](https://github.com/dequelabs/cauldron/commit/82f455cdd57dcf86689ac3ee740c9ab3b7d4fee5))


### Bug Fixes

* **react:** prevent onClickOutside from being called incorrectly when using target ([#1924](https://github.com/dequelabs/cauldron/issues/1924)) ([0d77c45](https://github.com/dequelabs/cauldron/commit/0d77c457a39d0fa5e263f3f860a4472eb9661d5d))
* **style:** prevent platform tooltip from appearing on ellipsized text in Safari ([#1927](https://github.com/dequelabs/cauldron/issues/1927)) ([0421855](https://github.com/dequelabs/cauldron/commit/042185508bdfd0b3ecde4feec3ad4fb32985f66b))

### [6.17.1](https://github.com/dequelabs/cauldron/compare/v6.17.0...v6.17.1) (2025-05-16)


### Bug Fixes

* **Stepper:** fixed types for Stepper component ([#1933](https://github.com/dequelabs/cauldron/issues/1933)) ([ef7bc54](https://github.com/dequelabs/cauldron/commit/ef7bc54e8069e18f7ce84ce1feb5218aa96039af))

## [6.17.0](https://github.com/dequelabs/cauldron/compare/v6.16.0...v6.17.0) (2025-05-13)


### Features

* **AnchoredOverlay:** add shift middleware to handle overflowing overlays ([#1897](https://github.com/dequelabs/cauldron/issues/1897)) ([d7ad033](https://github.com/dequelabs/cauldron/commit/d7ad0332d547e7f910ff3cc993958068a530f813))
* **react, styles:** add `PageHeader` and `SectionHeader` components with styles and tests ([#1880](https://github.com/dequelabs/cauldron/issues/1880)) ([678bd47](https://github.com/dequelabs/cauldron/commit/678bd477b1bfeb4a4b7098f484aa9c934b4ed0d5))
* **react,styles:** add ActionMenu, ActionList components ([#1883](https://github.com/dequelabs/cauldron/issues/1883)) ([dce6ee5](https://github.com/dequelabs/cauldron/commit/dce6ee582ab8dc1db34ca48f78b9be8d922a62e4))
* **react,styles:** add EmptyState component ([#1913](https://github.com/dequelabs/cauldron/issues/1913)) ([b6278d3](https://github.com/dequelabs/cauldron/commit/b6278d32e114a49ad578a6249bcf35f8f97cee48))
* **react,styles:** add FieldGroup component ([#1873](https://github.com/dequelabs/cauldron/issues/1873)) ([95899ed](https://github.com/dequelabs/cauldron/commit/95899edbe208d58502ddecf8e008c9fe9b971892))
* **style:** update panel radius and padding ([#1905](https://github.com/dequelabs/cauldron/issues/1905)) ([b541dd6](https://github.com/dequelabs/cauldron/commit/b541dd62baa298e381e45d9924b79084099c751b))


### Bug Fixes

* **styles:** secondary disabled button background color ([#1808](https://github.com/dequelabs/cauldron/issues/1808)) ([bd8f773](https://github.com/dequelabs/cauldron/commit/bd8f7737db7e73420dc1ea923029774e191b2445)), closes [#1807](https://github.com/dequelabs/cauldron/issues/1807)
* **styles:** update complete indicator to display step count for safari ([#1900](https://github.com/dequelabs/cauldron/issues/1900)) ([edbb1fd](https://github.com/dequelabs/cauldron/commit/edbb1fd9a17d55a9db9ab08db73e9a98479ffe94))
* **styles:** use consistent variable naming for empty state ([#1921](https://github.com/dequelabs/cauldron/issues/1921)) ([210d5d0](https://github.com/dequelabs/cauldron/commit/210d5d0c4d32f2d87862d7a2e0ffd7e7d887a29f))

## [6.16.0](https://github.com/dequelabs/cauldron/compare/v6.15.0...v6.16.0) (2025-03-20)


### Features

* **react, styles:** combobox component multiselect ([#1816](https://github.com/dequelabs/cauldron/issues/1816)) ([22d45de](https://github.com/dequelabs/cauldron/commit/22d45de41ed3643a2ba5e6aef256312e06e0fd27))
* **react:** allow tooltip to be hidden for text ellipsis ([#1845](https://github.com/dequelabs/cauldron/issues/1845)) ([7b5a8cb](https://github.com/dequelabs/cauldron/commit/7b5a8cbd4b8ebb33b2b033dc4dfd55eced03bb67))
* **styles:** drawer uses variables for transition and timing function ([3705a69](https://github.com/dequelabs/cauldron/commit/3705a69cebd1d7e604d82c46c9641d82750b6d48)), closes [#1834](https://github.com/dequelabs/cauldron/issues/1834)
* **styles:** provide consistent drop shadow styles across all components ([#1832](https://github.com/dequelabs/cauldron/issues/1832)) ([a4cf47f](https://github.com/dequelabs/cauldron/commit/a4cf47f708dbb166a76655ada845f4acdff00576))


### Bug Fixes

* **react:** fix incorrect tooltipProps for TextEllipsis ([#1846](https://github.com/dequelabs/cauldron/issues/1846)) ([db12983](https://github.com/dequelabs/cauldron/commit/db12983af4e23cae12c3d874ae2e85c3d5db1b88))

## [6.15.0](https://github.com/dequelabs/cauldron/compare/v6.14.0...v6.15.0) (2025-02-18)


### Features

* **a11y:** remove incorrect expanded attribute on OptionsMenu ([#1792](https://github.com/dequelabs/cauldron/issues/1792)) ([b60e295](https://github.com/dequelabs/cauldron/commit/b60e2954f41f5f62e87464265525a33cc0258626))
* **button:** Add "badge" variant ([#1795](https://github.com/dequelabs/cauldron/issues/1795)) ([1653ddc](https://github.com/dequelabs/cauldron/commit/1653ddc785e18a7435abea6e359eaa935e453692))
* **react:** hide required text in label for AT ([#1550](https://github.com/dequelabs/cauldron/issues/1550)) ([dfa0905](https://github.com/dequelabs/cauldron/commit/dfa0905e9635df670da68f336121215e50c77372))


### Bug Fixes

* **react:** deprecate RadioCardGroup component ([#1788](https://github.com/dequelabs/cauldron/issues/1788)) ([2c1219d](https://github.com/dequelabs/cauldron/commit/2c1219d1225de75d65b1c64a6a3e9df652ea35b4))
* **styles:** fix incorrect drawer width variable usage ([#1803](https://github.com/dequelabs/cauldron/issues/1803)) ([df008fe](https://github.com/dequelabs/cauldron/commit/df008fea797a6b07ed2993eb7a7ed0e563e6da75))

## [6.14.0](https://github.com/dequelabs/cauldron/compare/v6.13.0...v6.14.0) (2024-12-20)


### Features

* **react:** add focusTrap options to AnchoredOverlay ([#1775](https://github.com/dequelabs/cauldron/issues/1775)) ([0a00d24](https://github.com/dequelabs/cauldron/commit/0a00d24f75b0183ee90e30f3e7362eeebc1c6847))


### Bug Fixes

* **react:** fix a11y active-descendant issue with controlled Listboxes ([#1776](https://github.com/dequelabs/cauldron/issues/1776)) ([897963b](https://github.com/dequelabs/cauldron/commit/897963ba1310fad155020bdb43738730d82f1283))
* **react:** fix listbox focus issue when listbox options have changed ([#1777](https://github.com/dequelabs/cauldron/issues/1777)) ([55d370c](https://github.com/dequelabs/cauldron/commit/55d370c097b8ff0b9dab012d364253fc44ab8a17))

## [6.13.0](https://github.com/dequelabs/cauldron/compare/v6.12.0...v6.13.0) (2024-12-18)


### Features

* **react,style:** add AnchoredOverlay component, refactor Tooltip and Popover to use AnchoredOverlay ([#1760](https://github.com/dequelabs/cauldron/issues/1760)) ([6773975](https://github.com/dequelabs/cauldron/commit/67739754b0c6368ec1db878ace917730db102797))
* **react:** add max-width column configuration to Table grids ([#1770](https://github.com/dequelabs/cauldron/issues/1770)) ([dc7e4ac](https://github.com/dequelabs/cauldron/commit/dc7e4ac43be846ee6faa6b1cf878753aed1b6a31))
* **react:** add multiselect to Listbox component ([#1763](https://github.com/dequelabs/cauldron/issues/1763)) ([afa8fb4](https://github.com/dequelabs/cauldron/commit/afa8fb4f89d43e453eccfa2c39587e4fee0bc9cf))
* **react:** remove focus-trap-react replacing with internally managed focus traps ([#1730](https://github.com/dequelabs/cauldron/issues/1730)) ([775bed0](https://github.com/dequelabs/cauldron/commit/775bed0e4becc55af34e69495ee0b6e3db3a11be))


### Bug Fixes

* **react:** remove defaultProps from sidebar, use default parameters instead ([#1764](https://github.com/dequelabs/cauldron/issues/1764)) ([e4a3441](https://github.com/dequelabs/cauldron/commit/e4a3441d8497f656dbec6afa35a989a139d430e7))

## [6.12.0](https://github.com/dequelabs/cauldron/compare/v6.11.0...v6.12.0) (2024-12-04)


### Features

* **react,styles:** add grid layout for table component ([#1748](https://github.com/dequelabs/cauldron/issues/1748)) ([983c89f](https://github.com/dequelabs/cauldron/commit/983c89f21b584f1cef2c405c9e2db03529edbec1))
* **styles:** synced `table` ([#1745](https://github.com/dequelabs/cauldron/issues/1745)) ([4531fb6](https://github.com/dequelabs/cauldron/commit/4531fb687cf53a1f40aad11c1494b38b2b04038d))
* **styles:** synced tabs with design ([#1741](https://github.com/dequelabs/cauldron/issues/1741)) ([242ac5d](https://github.com/dequelabs/cauldron/commit/242ac5d921b08476e1d65219c24c7ae0a9d432df))


### Bug Fixes

* **react:** fix non-text contrast with text fields ([#1756](https://github.com/dequelabs/cauldron/issues/1756)) ([afe4062](https://github.com/dequelabs/cauldron/commit/afe40620f9eaa560b55f03368034fd99d50068ec))

## [6.11.0](https://github.com/dequelabs/cauldron/compare/v6.10.1...v6.11.0) (2024-11-06)


### Features

* upgrade to react 18 ([#1731](https://github.com/dequelabs/cauldron/issues/1731)) ([745aebb](https://github.com/dequelabs/cauldron/commit/745aebb773cb357e50c5e9ff4dcd5bc0a1cd73fb)), closes [#631](https://github.com/dequelabs/cauldron/issues/631) [#1685](https://github.com/dequelabs/cauldron/issues/1685)

### [6.10.1](https://github.com/dequelabs/cauldron/compare/v6.10.0...v6.10.1) (2024-10-25)


### Bug Fixes

* onSelect prop for OptionsMenu is optional ([#1734](https://github.com/dequelabs/cauldron/issues/1734)) ([9bd6636](https://github.com/dequelabs/cauldron/commit/9bd66364d7a79b1fa9e4ee09f0672efec835ee49))

## [6.10.0](https://github.com/dequelabs/cauldron/compare/v6.9.0...v6.10.0) (2024-10-16)


### Features

* **react:** support react 17 ([#1680](https://github.com/dequelabs/cauldron/issues/1680)) ([453f7da](https://github.com/dequelabs/cauldron/commit/453f7da615342c04c437f68dc8ab4396dee775cc))

## [6.9.0](https://github.com/dequelabs/cauldron/compare/v6.8.0...v6.9.0) (2024-10-16)


### Features

* **ClickOutsideListener:** refactor and allow for ref targets ([#1687](https://github.com/dequelabs/cauldron/issues/1687)) ([8f770f3](https://github.com/dequelabs/cauldron/commit/8f770f32e46104312a50bc26d81f8c53e0a6c036))
* **icon:** added `broken-image` icon ([#1700](https://github.com/dequelabs/cauldron/issues/1700)) ([d64ab15](https://github.com/dequelabs/cauldron/commit/d64ab15b841b12bd15c427b722e71ad9eede0f2e))
* **react,styles:** add BottomSheet component ([#1694](https://github.com/dequelabs/cauldron/issues/1694)) ([5a2f12d](https://github.com/dequelabs/cauldron/commit/5a2f12d4e47970e809238328a9d8df1afe26ba3c))
* **react,styles:** add Drawer component ([#1646](https://github.com/dequelabs/cauldron/issues/1646)) ([4be82cb](https://github.com/dequelabs/cauldron/commit/4be82cb3f7943c67330aef2f2d47215d83e5f294))
* **styles:** synced Link component ([#1675](https://github.com/dequelabs/cauldron/issues/1675)) ([8ff3885](https://github.com/dequelabs/cauldron/commit/8ff3885e5a1b06dbf41a80e728da85cf6b77f9b8))
* **styles:** synced TextField component with designs ([#1696](https://github.com/dequelabs/cauldron/issues/1696)) ([1971a3b](https://github.com/dequelabs/cauldron/commit/1971a3b448aa8a26369ec4bd1f4974433af547e2))


### Bug Fixes

* **docker:** use the default value of playwright_version ARG declared before the first FROM ([#1704](https://github.com/dequelabs/cauldron/issues/1704)) ([fbd45e8](https://github.com/dequelabs/cauldron/commit/fbd45e8c95c596139647e766c49da18c499c8dbb))
* **Notice:** allow className to be passed into Notice component ([#1702](https://github.com/dequelabs/cauldron/issues/1702)) ([cb86dd3](https://github.com/dequelabs/cauldron/commit/cb86dd32fc28fbb024d4c3007d5d2697eec7bf69))
* **react:** fix incorrect icon size for IconButton[large] ([#1655](https://github.com/dequelabs/cauldron/issues/1655)) ([b2cf09f](https://github.com/dequelabs/cauldron/commit/b2cf09f331c845f2e15bb98484930501581ee73a))
* **styles:** fix content alignment for button containing icons ([#1713](https://github.com/dequelabs/cauldron/issues/1713)) ([683a8c9](https://github.com/dequelabs/cauldron/commit/683a8c93875a545b9eaf9e6e1f2f84d87aa172bd))
* **styles:** fix spacing between title and content for notice component ([#1722](https://github.com/dequelabs/cauldron/issues/1722)) ([906a352](https://github.com/dequelabs/cauldron/commit/906a3520067fb15cf2959f64773fbb2778c4d7f0))
* **styles:** spacing between icon and text within badge ([#1724](https://github.com/dequelabs/cauldron/issues/1724)) ([62992eb](https://github.com/dequelabs/cauldron/commit/62992eb193649088e1ee4020e92a54b77b746793))

## [6.8.0](https://github.com/dequelabs/cauldron/compare/v6.7.0...v6.8.0) (2024-10-08)


### Features

* **ClickOutsideListener:** refactor and allow for ref targets ([#1687](https://github.com/dequelabs/cauldron/issues/1687)) ([8f770f3](https://github.com/dequelabs/cauldron/commit/8f770f32e46104312a50bc26d81f8c53e0a6c036))
* **icon:** added `broken-image` icon ([#1700](https://github.com/dequelabs/cauldron/issues/1700)) ([d64ab15](https://github.com/dequelabs/cauldron/commit/d64ab15b841b12bd15c427b722e71ad9eede0f2e))
* **react,styles:** add BottomSheet component ([#1694](https://github.com/dequelabs/cauldron/issues/1694)) ([5a2f12d](https://github.com/dequelabs/cauldron/commit/5a2f12d4e47970e809238328a9d8df1afe26ba3c))
* **react,styles:** add Drawer component ([#1646](https://github.com/dequelabs/cauldron/issues/1646)) ([4be82cb](https://github.com/dequelabs/cauldron/commit/4be82cb3f7943c67330aef2f2d47215d83e5f294))
* **styles:** synced Link component ([#1675](https://github.com/dequelabs/cauldron/issues/1675)) ([8ff3885](https://github.com/dequelabs/cauldron/commit/8ff3885e5a1b06dbf41a80e728da85cf6b77f9b8))


### Bug Fixes

* **docker:** use the default value of playwright_version ARG declared before the first FROM ([#1704](https://github.com/dequelabs/cauldron/issues/1704)) ([fbd45e8](https://github.com/dequelabs/cauldron/commit/fbd45e8c95c596139647e766c49da18c499c8dbb))
* **Notice:** allow className to be passed into Notice component ([#1702](https://github.com/dequelabs/cauldron/issues/1702)) ([cb86dd3](https://github.com/dequelabs/cauldron/commit/cb86dd32fc28fbb024d4c3007d5d2697eec7bf69))
* **react:** fix incorrect icon size for IconButton[large] ([#1655](https://github.com/dequelabs/cauldron/issues/1655)) ([b2cf09f](https://github.com/dequelabs/cauldron/commit/b2cf09f331c845f2e15bb98484930501581ee73a))

## [6.7.0](https://github.com/dequelabs/cauldron/compare/v6.6.1...v6.7.0) (2024-09-11)


### Features

* **icon:** images icon ([#1649](https://github.com/dequelabs/cauldron/issues/1649)) ([411482d](https://github.com/dequelabs/cauldron/commit/411482df40038b27cd7bfbeceb2eba9571a24540))
* **react:** added copy code functionality to `Code` component ([#1608](https://github.com/dequelabs/cauldron/issues/1608)) ([b21d38c](https://github.com/dequelabs/cauldron/commit/b21d38caf974f34bb0371258cdae17c61d7ca92d))
* **styles:** synced `notice` styles ([#1665](https://github.com/dequelabs/cauldron/issues/1665)) ([1ed6c8f](https://github.com/dequelabs/cauldron/commit/1ed6c8fa7d06b1018ec31b8cc01ff2bee50260e9))

### [6.6.1](https://github.com/dequelabs/cauldron/compare/v6.6.0...v6.6.1) (2024-08-21)


### Bug Fixes

* **styles:** combobox option active icon color ([#1642](https://github.com/dequelabs/cauldron/issues/1642)) ([8cea852](https://github.com/dequelabs/cauldron/commit/8cea852157023c8b5019c68336bc5bfd1a2f8448))

## [6.6.0](https://github.com/dequelabs/cauldron/compare/v6.5.0...v6.6.0) (2024-08-13)


### Features

* **react:** add CopyButton component ([#1603](https://github.com/dequelabs/cauldron/issues/1603)) ([c570ece](https://github.com/dequelabs/cauldron/commit/c570eceb5fa743ffff7ff75ea907652aa6968a42))
* **react:** add indeterminate support to checkbox ([#1621](https://github.com/dequelabs/cauldron/issues/1621)) ([c49bfd2](https://github.com/dequelabs/cauldron/commit/c49bfd2bb0e8f48574a7e3d81f2e324aa43df949)), closes [#479](https://github.com/dequelabs/cauldron/issues/479) [#479](https://github.com/dequelabs/cauldron/issues/479)
* **styles,react:** added size prop to tag and synced with designs ([#1602](https://github.com/dequelabs/cauldron/issues/1602)) ([946b10d](https://github.com/dequelabs/cauldron/commit/946b10da549e65374f2e9623506f732e57b7ab0d))

## [6.5.0](https://github.com/dequelabs/cauldron/compare/v6.4.2...v6.5.0) (2024-08-07)


### Features

* added prop to hide\show first\last pages for `Pagination` ([#1616](https://github.com/dequelabs/cauldron/issues/1616)) ([eb0a056](https://github.com/dequelabs/cauldron/commit/eb0a056f127f7712727e0d9e38a09468742ca271))
* **react:** `ImpactBadge` component ([#1612](https://github.com/dequelabs/cauldron/issues/1612)) ([53ae3d0](https://github.com/dequelabs/cauldron/commit/53ae3d05aeb1b6263b33faf44c576ced7c814608))
* **react:** add Button tertiary variant ([#1592](https://github.com/dequelabs/cauldron/issues/1592)) ([40759db](https://github.com/dequelabs/cauldron/commit/40759dba9c0e1431ada465eac4d6cf9b155cc6dd))
* **react:** add IconButton tertiary variant ([#1598](https://github.com/dequelabs/cauldron/issues/1598)) ([c0101d7](https://github.com/dequelabs/cauldron/commit/c0101d733714387bd5931d64ea854115fa1d5c07))
* **react:** added badge component ([#1610](https://github.com/dequelabs/cauldron/issues/1610)) ([37be24a](https://github.com/dequelabs/cauldron/commit/37be24aa45d75248bb11bdc3ad8408c15b0c3096))
* **react:** fix show prop and add defaultShow prop ([#1606](https://github.com/dequelabs/cauldron/issues/1606)) ([f1f0163](https://github.com/dequelabs/cauldron/commit/f1f016388543360dc6a525037d583dc3b8f72835))
* **styles:** added new typography system ([#1584](https://github.com/dequelabs/cauldron/issues/1584)) ([41dad21](https://github.com/dequelabs/cauldron/commit/41dad212a92bef7e31ce446835984110b85b2c29))
* **styles:** adjust button typography and text sizes ([#1596](https://github.com/dequelabs/cauldron/issues/1596)) ([31c9c18](https://github.com/dequelabs/cauldron/commit/31c9c18a2b6a023b3134fe4b9e41d797ed9481b9))
* **styles:** flag DefinitionButton as a deprecated class ([#1593](https://github.com/dequelabs/cauldron/issues/1593)) ([2657ce8](https://github.com/dequelabs/cauldron/commit/2657ce8bab2446496b82d65f1f16e13dee257b26))


### Bug Fixes

* **Button:** fix missing border for tertiary buttons in dark mode ([#1611](https://github.com/dequelabs/cauldron/issues/1611)) ([256641b](https://github.com/dequelabs/cauldron/commit/256641b5883108529152d2a299088dcc6f7ef146))
* **react:** Dialog closes instead of contained tooltip on escape key ([#1594](https://github.com/dequelabs/cauldron/issues/1594)) ([a3f374a](https://github.com/dequelabs/cauldron/commit/a3f374a622ff1aace2cb9bba19a9a793ddfadb6e))
* **styles:** synced breadcrumb with design ([#1600](https://github.com/dequelabs/cauldron/issues/1600)) ([f51057b](https://github.com/dequelabs/cauldron/commit/f51057b7e9f32b459ee2181c8edb7d7b6500cdd1))
* synced `Notice` component with design ([#1605](https://github.com/dequelabs/cauldron/issues/1605)) ([9eab948](https://github.com/dequelabs/cauldron/commit/9eab948b599b57a6bae4e637536012d6d8d54146))

### [6.4.2](https://github.com/dequelabs/cauldron/compare/v6.4.1...v6.4.2) (2024-07-10)


### Bug Fixes

* **Dialog:** switch dialog tests to react testing library and fix heading type ([#1501](https://github.com/dequelabs/cauldron/issues/1501)) ([3b7a548](https://github.com/dequelabs/cauldron/commit/3b7a548163d0e0d78c79e7fdba0d79b60e004724))
* **react:** fix incorrect React.Fragment for ContentNode type ([#1521](https://github.com/dequelabs/cauldron/issues/1521)) ([2f7e190](https://github.com/dequelabs/cauldron/commit/2f7e190a85a96c9b6eb5ee64002f4341bdd08d19))
* **react:** use capture phase instead of bubble phase for esc keypress on Tooltip ([#1569](https://github.com/dequelabs/cauldron/issues/1569)) ([1bc0e02](https://github.com/dequelabs/cauldron/commit/1bc0e02ab25d6fbb900896394de59da3fe3c2916))

### [6.4.1](https://github.com/dequelabs/cauldron/compare/v6.4.0...v6.4.1) (2024-06-05)


### Bug Fixes

* **Combobox:** fix issue where autocomplete automatic does not fire selection event ([#1493](https://github.com/dequelabs/cauldron/issues/1493)) ([0f061da](https://github.com/dequelabs/cauldron/commit/0f061da64bba7fe5c48ac43b75c8c4877d67c25e))
* **IconButton:** loosen polymorphic type to allow for any type of JSXElement ([#1494](https://github.com/dequelabs/cauldron/issues/1494)) ([0408555](https://github.com/dequelabs/cauldron/commit/040855523776cb753787654634a0cf2a1ebd30e0))
* **react:** make focusOnInitialRender work without setTimeout ([#1486](https://github.com/dequelabs/cauldron/issues/1486)) ([fc280bd](https://github.com/dequelabs/cauldron/commit/fc280bd3433011c4c265c3f7ce8784a13fc7cfe0))
* set `value` rather than `label` when using `onChange` and `onSelectionChange` with `Combobox` ([#1500](https://github.com/dequelabs/cauldron/issues/1500)) ([9defe04](https://github.com/dequelabs/cauldron/commit/9defe04ed5b2741201d6d6ce2036f3815a78a7aa))
* **styles:** fix issue where field focus ring did not provide enough contrast ([#1489](https://github.com/dequelabs/cauldron/issues/1489)) ([adefb4a](https://github.com/dequelabs/cauldron/commit/adefb4a77a4e18172e92db1cccfae446a25d86ca))

## [6.4.0](https://github.com/dequelabs/cauldron/compare/v6.3.2...v6.4.0) (2024-05-16)


### Features

* **react:** deprecate individual tooltip props for IconButton replacing with tooltipProps ([#1465](https://github.com/dequelabs/cauldron/issues/1465)) ([b5ed8b0](https://github.com/dequelabs/cauldron/commit/b5ed8b0dbe520c34ca46dd775194ee56e3d7a960))
* **react:** support use of custom classNames with Toast component ([#1447](https://github.com/dequelabs/cauldron/issues/1447)) ([ea1aa6d](https://github.com/dequelabs/cauldron/commit/ea1aa6dc54e79d0c09817b7cff744802f52b196b))
* **styles:** adjust button thin height to minimally be set to 24px ([#1420](https://github.com/dequelabs/cauldron/issues/1420)) ([8ee7748](https://github.com/dequelabs/cauldron/commit/8ee7748b840a11b845524bca9244165c96b154b6))
* **styles:** allow arbitrary heading levels to be styled consistently for TwoColumnPanel headers ([#1454](https://github.com/dequelabs/cauldron/issues/1454)) ([3ee3378](https://github.com/dequelabs/cauldron/commit/3ee3378c33a4d027c6574b176208280b510cb312))


### Bug Fixes

* **react:** fix BreadcrumbLink type interface to correctly allow for polymorphic anchor components ([#1441](https://github.com/dequelabs/cauldron/issues/1441)) ([fd12436](https://github.com/dequelabs/cauldron/commit/fd12436069a6cfa025ce91c66892b23654262309))
* **styles:** fix issue with text overflow leading to timeline details to be misaligned ([#1479](https://github.com/dequelabs/cauldron/issues/1479)) ([6b5e676](https://github.com/dequelabs/cauldron/commit/6b5e67668c07c32346f7b2647d8ecfbc2601f410))

### [6.3.2](https://github.com/dequelabs/cauldron/compare/v6.3.1...v6.3.2) (2024-04-03)


### Bug Fixes

* fix toast bug where screen readers dont read toast ([#1437](https://github.com/dequelabs/cauldron/issues/1437)) ([80b7d36](https://github.com/dequelabs/cauldron/commit/80b7d36634ec9a9e094c09e0edeafa635d6f1c18))
* **react:** update input value for SearchField in controlled case ([#1433](https://github.com/dequelabs/cauldron/issues/1433)) ([9a49861](https://github.com/dequelabs/cauldron/commit/9a498617be23ee60443c2b12b57a8182f6434649)), closes [#1432](https://github.com/dequelabs/cauldron/issues/1432)

### [6.3.1](https://github.com/dequelabs/cauldron/compare/v6.3.0...v6.3.1) (2024-03-21)


### Bug Fixes

* **react:** consolidate polymorphic types to allow for better typehints and code linting when using polymorphic components ([#1414](https://github.com/dequelabs/cauldron/issues/1414)) ([2fa4aa0](https://github.com/dequelabs/cauldron/commit/2fa4aa021a5a78256f22561abf7a22af7aea0300))
* **react:** prevent search field input from inheriting unintended styles from default TextField ([#1425](https://github.com/dequelabs/cauldron/issues/1425)) ([c76774e](https://github.com/dequelabs/cauldron/commit/c76774e83fefebc5c2b95dff81ef9c6a498ddca6))

## [6.3.0](https://github.com/dequelabs/cauldron/compare/v6.2.1...v6.3.0) (2024-03-14)


### Features

* **react,styles:** add SearchField and internal TextFieldWrapper components ([#1372](https://github.com/dequelabs/cauldron/issues/1372)) ([46b16a1](https://github.com/dequelabs/cauldron/commit/46b16a14b8ec5fc1480cefa5ba4dd2ad8c478cbc))
* **react:** Add property to include trailing children for SearchField component ([#1385](https://github.com/dequelabs/cauldron/issues/1385)) ([88e97f1](https://github.com/dequelabs/cauldron/commit/88e97f1950a23b62fe5a4b2a7c3e9750e26fb397))
* **react:** add ref support to Link ([#1357](https://github.com/dequelabs/cauldron/issues/1357)) ([5d92f1e](https://github.com/dequelabs/cauldron/commit/5d92f1e2b49f6a5ce814de4c996c285c79d4fab4))
* **react:** Add TextEllipsis utility component ([#1354](https://github.com/dequelabs/cauldron/issues/1354)) ([3e6e4cd](https://github.com/dequelabs/cauldron/commit/3e6e4cd8aa661f3b81bcdddbd538f77706f23283))


### Bug Fixes

* **react:** ensure Tooltip cleans up association id after removal ([#1370](https://github.com/dequelabs/cauldron/issues/1370)) ([595b9fb](https://github.com/dequelabs/cauldron/commit/595b9fbc6d1a1dde87c0ff54d7c26c6f5e135241))

### [6.2.1](https://github.com/dequelabs/cauldron/compare/v6.2.0...v6.2.1) (2024-02-20)


### Bug Fixes

* **react:** restore missing types from lib ([#1348](https://github.com/dequelabs/cauldron/issues/1348)) ([edb685a](https://github.com/dequelabs/cauldron/commit/edb685a396ca8ad0262ef0812a42a38cf49d51ef))

## [6.2.0](https://github.com/dequelabs/cauldron/compare/v6.1.0...v6.2.0) (2024-02-13)


### Features

* **react,styles:** add Timeline component ([#1325](https://github.com/dequelabs/cauldron/issues/1325)) ([6628503](https://github.com/dequelabs/cauldron/commit/6628503713cbcdc289bb6d736cdd689670da52b7))


### Bug Fixes

* **Combobox:** fix incorrect type for Combobox ref ([#1326](https://github.com/dequelabs/cauldron/issues/1326)) ([c2d49bd](https://github.com/dequelabs/cauldron/commit/c2d49bda4b1a4136482192601ecbc9aa911664dc))
* **react:** fix incorrect aria when Combobox has no results ([#1332](https://github.com/dequelabs/cauldron/issues/1332)) ([023ddac](https://github.com/dequelabs/cauldron/commit/023ddacc9fa08a35542afb6b866277d727d11c67))
* **react:** fix misuse of dom globals preventing ssr usage ([#1328](https://github.com/dequelabs/cauldron/issues/1328)) ([ef37e97](https://github.com/dequelabs/cauldron/commit/ef37e97726dfcc1af2d2cc8f3957a172479797e9))
* **react:** use default hover cursor when checkboxes are disabled ([#1340](https://github.com/dequelabs/cauldron/issues/1340)) ([3818823](https://github.com/dequelabs/cauldron/commit/3818823b0c60df33555a10cd96c97f4e3c29aad1))
* **styles:** fix incorrect icon size with Dialog close buttons ([#1327](https://github.com/dequelabs/cauldron/issues/1327)) ([f877edf](https://github.com/dequelabs/cauldron/commit/f877edfdd24548af977bd62cf57bb561f8d7a957))
* **TextField:** prevent className clobbering on TextField input ([#1338](https://github.com/dequelabs/cauldron/issues/1338)) ([9bf6c09](https://github.com/dequelabs/cauldron/commit/9bf6c09d6a70fb95a3992ba223e79043cf906dfb))

## [6.1.0](https://github.com/dequelabs/cauldron/compare/v6.0.0...v6.1.0) (2024-01-24)


### Features

* synced tabs with uxpin ([#1292](https://github.com/dequelabs/cauldron/issues/1292)) ([403a38d](https://github.com/dequelabs/cauldron/commit/403a38d4cc3388d453be20c8308b0c20db94c119))


### Bug Fixes

* **Combobox:** prevent default event  when Combobox listbox is expanded on enter keypress ([#1319](https://github.com/dequelabs/cauldron/issues/1319)) ([6de7685](https://github.com/dequelabs/cauldron/commit/6de7685ab576bf8d1a2edb36051486576a046cb4))
* **Combobox:** set aria-activedescendant correctly when listbox is expanded with selected value ([#1320](https://github.com/dequelabs/cauldron/issues/1320)) ([3a04d8b](https://github.com/dequelabs/cauldron/commit/3a04d8b8ec3b2821ce33a3667266732841c22df5))
* **react,styles:** keep rest background for disabled:active button state ([#1310](https://github.com/dequelabs/cauldron/issues/1310)) ([ca3aa82](https://github.com/dequelabs/cauldron/commit/ca3aa821bb47efbf7c2aac28d22937b599d8bc89))
* **style:** removed double bottom border and added padding for < 64 rem ([#1303](https://github.com/dequelabs/cauldron/issues/1303)) ([c37994c](https://github.com/dequelabs/cauldron/commit/c37994cd2b1a02ddd8086d27d9e76380ac8775ec))
* **styles:** use correct border for table headers with row headings ([#1308](https://github.com/dequelabs/cauldron/issues/1308)) ([b991497](https://github.com/dequelabs/cauldron/commit/b9914978995b7a75e8f4e0bd411d90b2752be992))
* **style:** synced stepper with pattern library ([#1251](https://github.com/dequelabs/cauldron/issues/1251)) ([7c3f70b](https://github.com/dequelabs/cauldron/commit/7c3f70bef1ab2a8d88e891752e032d5ed27c9083))
* **style:** Synced styles and added large variant of IconButton ([#1304](https://github.com/dequelabs/cauldron/issues/1304)) ([e5868a1](https://github.com/dequelabs/cauldron/commit/e5868a15a355d351d3d64f041aa609e3e81b8a29))
* **style:** synced text field styles with pattern library ([#1206](https://github.com/dequelabs/cauldron/issues/1206)) ([51a804a](https://github.com/dequelabs/cauldron/commit/51a804a162fa2482529e443a0a41808c1ce2fa78))

## [6.0.0](https://github.com/dequelabs/cauldron/compare/v5.13.0...v6.0.0) (2023-12-20)


### ⚠ BREAKING CHANGES

* **react:** Removed variant property from Loader/LoaderOverlay components.
* **react,styles:** remove Card component and styles ([#1248](https://github.com/dequelabs/cauldron/issues/1248)) ([9b55195](https://github.com/dequelabs/cauldron/commit/9b5519502d706d3e67a7122185c4b24e8c241eba))
* **react,styles:** remove IssuePanel component and styles ([#1246](https://github.com/dequelabs/cauldron/issues/1246)) ([b78f5e7](https://github.com/dequelabs/cauldron/commit/b78f5e76abd6519f07d43eb58f06df7408a2345a))
* **react,styles:** remove Pointout component and styles ([#1247](https://github.com/dequelabs/cauldron/issues/1247)) ([7b5349d](https://github.com/dequelabs/cauldron/commit/7b5349dcb0cb92753d825dae07f82f2ac3442e2e))
* **react:** remove large overlay ([#1205](https://github.com/dequelabs/cauldron/issues/1205)) ([e93ae35](https://github.com/dequelabs/cauldron/commit/e93ae35e849e875a2d11efd0c05118cf8a9323a7))
* **react:** remove PropTypes from all react components ([8540614](https://github.com/dequelabs/cauldron/commit/8540614b7e99ffa97affab628ed4e50a800b5a67))

## [5.13.0](https://github.com/dequelabs/cauldron/compare/v5.12.0...v5.13.0) (2023-12-01)


### Features

* **Combobox:** allow combobox to take an input ref ([#1297](https://github.com/dequelabs/cauldron/issues/1297)) ([6dd5a34](https://github.com/dequelabs/cauldron/commit/6dd5a3404e743f0ec246056c2fe81666e064ce1c))
* **Dialog:** ensure that dialogs are labelled by their heading ([#1260](https://github.com/dequelabs/cauldron/issues/1260)) ([e08b517](https://github.com/dequelabs/cauldron/commit/e08b5178d26dddcac433c170dd411820194121b0))

## [5.12.0](https://github.com/dequelabs/cauldron/compare/v5.11.0...v5.12.0) (2023-11-10)


### Features

* **icons:** add step forward/back icons ([#1286](https://github.com/dequelabs/cauldron/issues/1286)) ([06dfa4e](https://github.com/dequelabs/cauldron/commit/06dfa4e82e24f195d107ce5dcd04c2af34e62bc8))

## [5.11.0](https://github.com/dequelabs/cauldron/compare/v5.10.0...v5.11.0) (2023-11-09)


### Features

* **react:** sync alert modals with uxpin ([5cfcb57](https://github.com/dequelabs/cauldron/commit/5cfcb5756051d09578f78fb60b49b4ef073504ae))


### Bug Fixes

* review comments ([5e22461](https://github.com/dequelabs/cauldron/commit/5e2246189d32c042a5f5c0d80c31fd2fdb36c801))

## [5.10.0](https://github.com/dequelabs/cauldron/compare/v5.9.1...v5.10.0) (2023-11-07)


### Features

* **Combobox:** add custom formValue prop to ComboboxOption ([#1264](https://github.com/dequelabs/cauldron/issues/1264)) ([00c9b9b](https://github.com/dequelabs/cauldron/commit/00c9b9bc478f7668b2d691ebd4b43ca32ea62fce))


### Bug Fixes

* **react:** prevent error for ComboboxOption when text contents are empty ([#1268](https://github.com/dequelabs/cauldron/issues/1268)) ([db30496](https://github.com/dequelabs/cauldron/commit/db30496963e9f0058ea62881c148ccc81c471b41))
* **styles:** fix incorrect focus ring on dialog close button ([#1257](https://github.com/dequelabs/cauldron/issues/1257)) ([42f3eff](https://github.com/dequelabs/cauldron/commit/42f3effca089fb927dd47ee48442425caa8b2ae1))
* Updated light theme focus-glow to correct focus color  ([#1181](https://github.com/dequelabs/cauldron/issues/1181)) ([63a93bb](https://github.com/dequelabs/cauldron/commit/63a93bb88d5f4f4c10c46e98cd060e10a6697cf1)), closes [#918](https://github.com/dequelabs/cauldron/issues/918)

### [5.9.1](https://github.com/dequelabs/cauldron/compare/v5.9.0...v5.9.1) (2023-10-20)


### Bug Fixes

* **styles:** fix layout issues with dialog header when wrapping ([#1253](https://github.com/dequelabs/cauldron/issues/1253)) ([565d26c](https://github.com/dequelabs/cauldron/commit/565d26c14bf3343e7b9466ff7e44b48df50297ba))

## [5.9.0](https://github.com/dequelabs/cauldron/compare/v5.8.1...v5.9.0) (2023-10-16)


### Features

* **Modal:** sync modal styles with pattern library and include alignment props ([#1236](https://github.com/dequelabs/cauldron/issues/1236)) ([3563505](https://github.com/dequelabs/cauldron/commit/356350519c56e2bf60f9c63a3796508fd454a268))
* **Popover:** add new component ([#1171](https://github.com/dequelabs/cauldron/issues/1171)) ([b09c14c](https://github.com/dequelabs/cauldron/commit/b09c14c1021068985abc35f8a5d946a040ea700c))
* **react:** add Combobox component ([#1180](https://github.com/dequelabs/cauldron/issues/1180)) ([4d29227](https://github.com/dequelabs/cauldron/commit/4d292274916c7399fd2b9ccc4daf6ca7d1968432))
* **react:** add Listbox component ([#1167](https://github.com/dequelabs/cauldron/issues/1167)) ([2562efe](https://github.com/dequelabs/cauldron/commit/2562efe585ad2d351dce721808dea9957b3b8a75))
* **styles:** apply a fixed size to radio/checkbox inherited from icon-size ([#1195](https://github.com/dequelabs/cauldron/issues/1195)) ([c7e293c](https://github.com/dequelabs/cauldron/commit/c7e293cc0a1907af5929d83c02fc30e3ba05bc78))
* **styles:** update focus-dark color to better contrast against different backgrounds ([#1194](https://github.com/dequelabs/cauldron/issues/1194)) ([e27cfd1](https://github.com/dequelabs/cauldron/commit/e27cfd137f2ccd54ea46c114ab513632ce3b7dcc))
* **styles:** update styles for Code component ([#1199](https://github.com/dequelabs/cauldron/issues/1199)) ([5921a8e](https://github.com/dequelabs/cauldron/commit/5921a8e624140fa987dbb63f89f78e1870c285dc))
* **TagButton:** add new tag button component ([#1191](https://github.com/dequelabs/cauldron/issues/1191)) ([033b4e8](https://github.com/dequelabs/cauldron/commit/033b4e816c59e800b883b09f0b7764fd0728e7b1))


### Bug Fixes

* corrected color of button tags on hover in light theme. ([#1162](https://github.com/dequelabs/cauldron/issues/1162)) ([b0d3b50](https://github.com/dequelabs/cauldron/commit/b0d3b5016cb8f19f46540882e94186bf32f6c03c))
* **react:** ensure that no results get announced for NVDA ([#1200](https://github.com/dequelabs/cauldron/issues/1200)) ([2093334](https://github.com/dequelabs/cauldron/commit/20933343c6216b028e41c77d490fbbca8d56d524))
* **react:** prevent esm modules from appearing in cjs dist ([#1207](https://github.com/dequelabs/cauldron/issues/1207)) ([29e23f8](https://github.com/dequelabs/cauldron/commit/29e23f8951d96b860aa4526811736bb3027b9214))
* **styles:** align Notice icon to top when text is wrapped ([#1225](https://github.com/dequelabs/cauldron/issues/1225)) ([f20fcb4](https://github.com/dequelabs/cauldron/commit/f20fcb40342c3e0881d062ba67db7bc24ee70d9b))
* **styles:** deprecation notices for table sort button styles ([#793](https://github.com/dequelabs/cauldron/issues/793)) ([5655cf1](https://github.com/dequelabs/cauldron/commit/5655cf1ae91d26e7a8dab85ea8bd3b05ef6b8b85))
* **styles:** fix color contrast for selected listbox options ([#1226](https://github.com/dequelabs/cauldron/issues/1226)) ([1e651e5](https://github.com/dequelabs/cauldron/commit/1e651e5c38976832bf7d1573207b27cd9643f82c))
* **styles:** fix color contrast issue for required text on TextField with error ([#1182](https://github.com/dequelabs/cauldron/issues/1182)) ([e151162](https://github.com/dequelabs/cauldron/commit/e1511621cdf3789b809a21869f501c68ddd60065))
* **styles:** fix color contrast issue with selected Combobox text ([#1235](https://github.com/dequelabs/cauldron/issues/1235)) ([06862aa](https://github.com/dequelabs/cauldron/commit/06862aa3b2301b787b28a50110467799817244e9))
* **styles:** prevent overflow for TwoColumnPanel left container at narrow viewports ([#1234](https://github.com/dequelabs/cauldron/issues/1234)) ([53b0649](https://github.com/dequelabs/cauldron/commit/53b06494753199f458878c60aa86a2cdda38f155))
* tooltip content cut off at reflow ([#1230](https://github.com/dequelabs/cauldron/issues/1230)) ([8f4cfab](https://github.com/dequelabs/cauldron/commit/8f4cfabf83bd84b6e92cb698daebea124ac7a125))

### [5.8.1](https://github.com/dequelabs/cauldron/compare/v5.8.0...v5.8.1) (2023-09-25)


### Bug Fixes

* **react:** prevent esm modules from appearing in cjs dist ([#1207](https://github.com/dequelabs/cauldron/issues/1207)) ([fdec72f](https://github.com/dequelabs/cauldron/commit/fdec72f4318c95998eeb35e87f99471b64b6358e))

## [5.8.0](https://github.com/dequelabs/cauldron/compare/v5.7.1...v5.8.0) (2023-09-05)


### Features

* **react:** Adds clock icon ([#1155](https://github.com/dequelabs/cauldron/issues/1155)) ([0dd10f2](https://github.com/dequelabs/cauldron/commit/0dd10f2c077a04808e31a826f3f1a2425c29cce4))


### Bug Fixes

* **breadcrumbs:** amend `/` separator colours in light and dark mode ([#1153](https://github.com/dequelabs/cauldron/issues/1153)) ([f2f134b](https://github.com/dequelabs/cauldron/commit/f2f134b5fe68252bf43d7fbb271aa6b3ca99e9fe))
* **react:** fix color contrast issue for accordion trigger on hover ([#1163](https://github.com/dequelabs/cauldron/issues/1163)) ([57df9d4](https://github.com/dequelabs/cauldron/commit/57df9d4fdced99ba9cd3b0ec9eb69e438bce56bc))
* **react:** fix issue where TwoColumnPanel would not collapse correctly with reduced motion ([#1158](https://github.com/dequelabs/cauldron/issues/1158)) ([ab3e5b8](https://github.com/dequelabs/cauldron/commit/ab3e5b872ceb6bed117c0c7ad993fb30fba040b2))
* **react:** fix options menu size and update documentation to v2 docs ([#1166](https://github.com/dequelabs/cauldron/issues/1166)) ([8df46f8](https://github.com/dequelabs/cauldron/commit/8df46f8243ab6d00025dcfe3350dce2fa86af04b))
* **table:** adjust border table thickness and sortable table icon ([#1154](https://github.com/dequelabs/cauldron/issues/1154)) ([5f0c732](https://github.com/dequelabs/cauldron/commit/5f0c7324cf7fc7b02cba8513c998877280fe45b9))
* **table:** position sort icons using flex-start ([#1160](https://github.com/dequelabs/cauldron/issues/1160)) ([dc735be](https://github.com/dequelabs/cauldron/commit/dc735bed609f67de5194e5142feed5deb8159805))

### [5.7.1](https://github.com/dequelabs/cauldron/compare/v5.7.0...v5.7.1) (2023-08-04)


### Bug Fixes

* **react:** ensure that Field__label remains for Radio/Checkbox for better backwards compatibility ([#1150](https://github.com/dequelabs/cauldron/issues/1150)) ([f86d18e](https://github.com/dequelabs/cauldron/commit/f86d18ecfef162ddcadc5cf8dcbe9c18a364f560))
* update pagination statusLabel type to ContentNode ([#1099](https://github.com/dequelabs/cauldron/issues/1099)) ([ade57cc](https://github.com/dequelabs/cauldron/commit/ade57ccab94c357708af8f812af66a701ab0168e))
* **react:** Correctly expose `theme` and `toggleTheme` from context ([#1148](https://github.com/dequelabs/cauldron/issues/1148)) ([f3d7c4d](https://github.com/dequelabs/cauldron/commit/f3d7c4d6bdff59238d25978abf7a9b9cbaa0473a))

## [5.7.0](https://github.com/dequelabs/cauldron/compare/v5.6.2...v5.7.0) (2023-08-02)


### Features

* **react:** allow for NavBar to include additional props for html div elements. ([#1144](https://github.com/dequelabs/cauldron/issues/1144)) ([b103453](https://github.com/dequelabs/cauldron/commit/b103453db0f59b2498de2653c5c5d88328c5bb99))
* **react,styles:** add Notice component ([#1136](https://github.com/dequelabs/cauldron/issues/1136)) ([14bfe32](https://github.com/dequelabs/cauldron/commit/14bfe32d8763a2a64e821823e5bd3a2befa76cf6))


### Bug Fixes

* fixes overflow bug on text-field and text-area ([#1143](https://github.com/dequelabs/cauldron/issues/1143)) ([10f53c9](https://github.com/dequelabs/cauldron/commit/10f53c90fe2466f913bb00c49fc0b8e1aad501b1))

### [5.6.2](https://github.com/dequelabs/cauldron/compare/v5.6.1...v5.6.2) (2023-07-28)


### Bug Fixes

* **styles:** fix bug where Error class changes are applied globally ([#1131](https://github.com/dequelabs/cauldron/issues/1131)) ([bb3ed29](https://github.com/dequelabs/cauldron/commit/bb3ed293f2c5de816f41b4835fdcb6defdb44d85))

### [5.6.1](https://github.com/dequelabs/cauldron/compare/v5.6.0...v5.6.1) (2023-07-26)


### Bug Fixes

* add support for tabIndex and other div element props to radiogroup ([#1128](https://github.com/dequelabs/cauldron/issues/1128)) ([35214f6](https://github.com/dequelabs/cauldron/commit/35214f626b71a9e28b7f7efe7659727c2fe36f8d))

## [5.6.0](https://github.com/dequelabs/cauldron/compare/v5.5.1...v5.6.0) (2023-07-26)


### Features

* support refs for radioGroup component ([#1125](https://github.com/dequelabs/cauldron/issues/1125)) ([9e1d45a](https://github.com/dequelabs/cauldron/commit/9e1d45a04ba9638556eff072d16b6c6735d4891e))


### Bug Fixes

* sync Tag component with uxpin ([#1122](https://github.com/dequelabs/cauldron/issues/1122)) ([0e6e408](https://github.com/dequelabs/cauldron/commit/0e6e408cfdd5647b725c378a89b2646d024eb2d1))

### [5.5.1](https://github.com/dequelabs/cauldron/compare/v5.5.0...v5.5.1) (2023-07-25)


### Bug Fixes

* **styles:** fix overflow styling on Radio Group and Checkbox and align styles with Pattern Library ([#1110](https://github.com/dequelabs/cauldron/issues/1110)) ([4f8a9ba](https://github.com/dequelabs/cauldron/commit/4f8a9bacee971b4eb71aa9d897491e96a91a4b2f))

## [5.5.0](https://github.com/dequelabs/cauldron/compare/v5.4.1...v5.5.0) (2023-07-19)


### Features

* **react:** respect prefers-reduced-motion when opening/closing ExpandCollapsePanel or Accordion ([#1112](https://github.com/dequelabs/cauldron/issues/1112)) ([cfe8292](https://github.com/dequelabs/cauldron/commit/cfe8292dda72f35da34b1568d6f21eeb76f4acc9))
* **styles:** removed unwanted text transform property ([#1102](https://github.com/dequelabs/cauldron/issues/1102)) ([fe1c8ad](https://github.com/dequelabs/cauldron/commit/fe1c8ad45eabfafee28691741220feab836c1113))


### Bug Fixes

* updated TwoColumnPanel to not override children keys ([#1100](https://github.com/dequelabs/cauldron/issues/1100)) ([b60588f](https://github.com/dequelabs/cauldron/commit/b60588fe44708a3fc01fb8bf18866171a8e0d9b3)), closes [#924](https://github.com/dequelabs/cauldron/issues/924)

### [5.4.1](https://github.com/dequelabs/cauldron/compare/v5.4.0...v5.4.1) (2023-06-21)


### Bug Fixes

* **react:** allow onBlur and onFocus to be passed to Checkbox without messing up focus state ([#1095](https://github.com/dequelabs/cauldron/issues/1095)) ([2dd973a](https://github.com/dequelabs/cauldron/commit/2dd973af4c6c6883a50049333f69c3eb8f8aea3a))

## [5.4.0](https://github.com/dequelabs/cauldron/compare/v5.3.0...v5.4.0) (2023-06-15)


### Features

* **react:** allow Select label to be a ReactNode ([#1091](https://github.com/dequelabs/cauldron/issues/1091)) ([18ac4e1](https://github.com/dequelabs/cauldron/commit/18ac4e1dbc6a0501162ce718409fe607ad63c777))


### Bug Fixes

* changed top bar height to 70px ([#1081](https://github.com/dequelabs/cauldron/issues/1081)) ([14d052e](https://github.com/dequelabs/cauldron/commit/14d052ed352a6d6a7e72e2e8250fe0dc8cd98364))
* **styles:** fix inaccessibile syntax highlight colors ([#1075](https://github.com/dequelabs/cauldron/issues/1075)) ([1fc89ed](https://github.com/dequelabs/cauldron/commit/1fc89edd2af2c8e89ee2a934f2eedee3f53a3691))

## [5.3.0](https://github.com/dequelabs/cauldron/compare/v5.2.0...v5.3.0) (2023-05-05)


### Features

* **RadioGroup:** add inline modifier for RadioGroup ([#1049](https://github.com/dequelabs/cauldron/issues/1049)) ([714a3a4](https://github.com/dequelabs/cauldron/commit/714a3a4b114b07cd006d86946922867cc67d4aed))
* **react:** include custom css var for setting table width and update table documentation ([#1035](https://github.com/dequelabs/cauldron/issues/1035)) ([c4857aa](https://github.com/dequelabs/cauldron/commit/c4857aa64f4d09274480ec6855232c18e5f43dbb))
* **react:** respect prefers-reduced-motion with Accordion ([#832](https://github.com/dequelabs/cauldron/issues/832)) ([9f1a3f9](https://github.com/dequelabs/cauldron/commit/9f1a3f920f2905d0fc5955a0abc171202b554f05))
* **styles:** adds darker colored warning variable ([#1066](https://github.com/dequelabs/cauldron/issues/1066)) ([a9c85dd](https://github.com/dequelabs/cauldron/commit/a9c85dd2584c977594b5e1f33047f1ab07de9a75))


### Bug Fixes

* **styles:** fix spacing between PanelHeading and PanelContent ([#1064](https://github.com/dequelabs/cauldron/issues/1064)) ([abdecaa](https://github.com/dequelabs/cauldron/commit/abdecaa3d71176786b55d5059cb267391a4116da))
* **styles:** prevent select text from overlapping with carat indicator ([#1058](https://github.com/dequelabs/cauldron/issues/1058)) ([7637a80](https://github.com/dequelabs/cauldron/commit/7637a808d1eed9295ca421eeca26cd59b07f203e))
* removed line height styling from button ([#1046](https://github.com/dequelabs/cauldron/issues/1046)) ([9daa8e8](https://github.com/dequelabs/cauldron/commit/9daa8e8527afc15748444ec2b0bdbcebe310553a))
* **react:** corrected toast component's padding ([#1047](https://github.com/dequelabs/cauldron/issues/1047)) ([e89d35c](https://github.com/dequelabs/cauldron/commit/e89d35c3aa952a992d01552164bd02e0adb28c6d))
* **style:** fix aggressive styles getting applied to nested elements in Panel ([#1045](https://github.com/dequelabs/cauldron/issues/1045)) ([de81016](https://github.com/dequelabs/cauldron/commit/de81016a8c1f47800ae7bb69ed64c17a0346f386))

## [5.2.0](https://github.com/dequelabs/cauldron/compare/v5.1.0...v5.2.0) (2023-04-27)

### Features

- **NavBar:** ensure NavBar sets aria-current=true by default on active items ([#973](https://github.com/dequelabs/cauldron/issues/973)) ([b109bdf](https://github.com/dequelabs/cauldron/commit/b109bdf739f156042a1182a276e9c8d1ccfbff10))
- **panel:** add composable components and revise docs ([#1025](https://github.com/dequelabs/cauldron/issues/1025)) ([90da2bc](https://github.com/dequelabs/cauldron/commit/90da2bc0600a5d9d889e3d27b99f43a075a4625e))

### Bug Fixes

- **Button:** ensure button.Link variant inherits its font-size to match inline text ([#971](https://github.com/dequelabs/cauldron/issues/971)) ([6e8ea8b](https://github.com/dequelabs/cauldron/commit/6e8ea8b271ca3e3fd8b3e08806a3767c4391a625))
- **react:** fix incorrect proptype for Offscreen component and update documentation to v2 ([#1026](https://github.com/dequelabs/cauldron/issues/1026)) ([c2d1521](https://github.com/dequelabs/cauldron/commit/c2d1521fdc00f63aee5c88c8c7453280b85aba8a))

## [5.1.0](https://github.com/dequelabs/cauldron/compare/v5.0.0...v5.1.0) (2023-04-04)

### Features

- **app:** add new spacing and colour variables ([#876](https://github.com/dequelabs/cauldron/issues/876)) ([f7af206](https://github.com/dequelabs/cauldron/commit/f7af2061c4314f69641af80c9f5bfffee8399f74))
- **icon:** add hashtag icon ([#953](https://github.com/dequelabs/cauldron/issues/953)) ([8d67f3f](https://github.com/dequelabs/cauldron/commit/8d67f3f39d75af259bea0e88437da019358af74e))
- **icon:** add Linkedin, Twitter and Github ([#966](https://github.com/dequelabs/cauldron/issues/966)) ([e571172](https://github.com/dequelabs/cauldron/commit/e57117296a44704278cb347138bc5b7f249c1fbf))
- **react:** allow pagination labels to take react nodes ([#956](https://github.com/dequelabs/cauldron/issues/956)) ([655da6e](https://github.com/dequelabs/cauldron/commit/655da6e04d8fd20a817a8325c5c2f2ce7aa93449))
- **react:** allow scrollability of Code component to be configured, auto-add tab-index to scrollable Code elements ([#996](https://github.com/dequelabs/cauldron/issues/996)) ([9b2de96](https://github.com/dequelabs/cauldron/commit/9b2de96a4469f97fa52a1a86b849c65c1de67450))
- **styles:** expose panel padding through a --panel-padding variable ([#921](https://github.com/dequelabs/cauldron/issues/921)) ([a361f9c](https://github.com/dequelabs/cauldron/commit/a361f9c70fc67df10d6707338e3b9f9fc632a143))
- **styles:** Replace variable focus light with a value that has higher color contrast ([#894](https://github.com/dequelabs/cauldron/issues/894)) ([e4949a7](https://github.com/dequelabs/cauldron/commit/e4949a7d22aba0e718af753d1316f5477f7096cd))
- **Toast:** make non-dismissible toasts positioned statically ([#959](https://github.com/dequelabs/cauldron/issues/959)) ([147f3dd](https://github.com/dequelabs/cauldron/commit/147f3dd9a4efc35e60d3af6b0c858937602145cd))
- Add share nodes icon ([#891](https://github.com/dequelabs/cauldron/issues/891)) ([ad01530](https://github.com/dequelabs/cauldron/commit/ad0153055f5c7511de647aa6bf69df9c095292e4))

### Bug Fixes

- **react:** ensure that Dialog and Toast components cleanup on unmount ([#1003](https://github.com/dequelabs/cauldron/issues/1003)) ([07163da](https://github.com/dequelabs/cauldron/commit/07163dabeca00347db6d6837797619d4c1827793))
- **react:** fix Breadcrumb separator using incorrect type; update to v2 documentation ([#983](https://github.com/dequelabs/cauldron/issues/983)) ([336beca](https://github.com/dequelabs/cauldron/commit/336beca10aa12b621e3d9d4788b1ec19566d2502))
- fix aria-hidden not toggling when Alert closes ([#986](https://github.com/dequelabs/cauldron/issues/986)) ([a8bd3cf](https://github.com/dequelabs/cauldron/commit/a8bd3cf0f8b2a1937fd795d19041f4757eeb442f))
- updated details to wrap text at smaller widths ([#913](https://github.com/dequelabs/cauldron/issues/913)) ([f147108](https://github.com/dequelabs/cauldron/commit/f147108b31af57d9773fc4530742203298a3c563))
- **breadcrumbs:** Allow long items and links to break fluidly ([#965](https://github.com/dequelabs/cauldron/issues/965)) ([f3b5709](https://github.com/dequelabs/cauldron/commit/f3b5709c91cec9bca27319e36c518051693ee8c5))
- **NavBar:** adjust styling for nav items per Bobby ([#936](https://github.com/dequelabs/cauldron/issues/936)) ([a56de75](https://github.com/dequelabs/cauldron/commit/a56de75e006256b8831d2a38b9afc6789d2ab90d))
- **OptionsMenu:** add spacing between focus outline and border ([#878](https://github.com/dequelabs/cauldron/issues/878)) ([ce15231](https://github.com/dequelabs/cauldron/commit/ce15231fee7ef6e5d8601786abe8af9e7dd5d7e2))
- **react:** correct pagination labels prop type ([#963](https://github.com/dequelabs/cauldron/issues/963)) ([f2e189b](https://github.com/dequelabs/cauldron/commit/f2e189b3b76442733f44636551f359941e6d2899))
- **react:** Make TwoColumnPanel wrap to prevent content from getting cut out ([#952](https://github.com/dequelabs/cauldron/issues/952)) ([ca04237](https://github.com/dequelabs/cauldron/commit/ca042373c80f1e08fd39508828df7830ceb9a9c4))
- **react:** only render icon button label where it is needed ([#962](https://github.com/dequelabs/cauldron/issues/962)) ([2e05a9c](https://github.com/dequelabs/cauldron/commit/2e05a9cc382d5a0908af6b38a9bfc46fa01b573c))
- allow word break and add max width to tooltip ([#948](https://github.com/dequelabs/cauldron/issues/948)) ([0645c1f](https://github.com/dequelabs/cauldron/commit/0645c1f3dfc3cdbd34ee7626ad16abece1935d75))
- fix overflow behavior of Select component ([#942](https://github.com/dequelabs/cauldron/issues/942)) ([390f5b1](https://github.com/dequelabs/cauldron/commit/390f5b18cfbdea30db2c0b083b66123d0721e78d))
- **react:** maintain focus on pagination button when last or first page is reached ([#937](https://github.com/dequelabs/cauldron/issues/937)) ([9ce8300](https://github.com/dequelabs/cauldron/commit/9ce83000b2a9b360f0d8303ae3a147c60a7101f5))
- **styles:** allow Tag to adjust width based on content ([#927](https://github.com/dequelabs/cauldron/issues/927)) ([1e5b9b0](https://github.com/dequelabs/cauldron/commit/1e5b9b01a8723ad0356a854a9b49a164878fa57b))
- **styles:** allow two column panel content to scroll ([#929](https://github.com/dequelabs/cauldron/issues/929)) ([de1da7f](https://github.com/dequelabs/cauldron/commit/de1da7f87f6c6aab3c2770b96b8029ae5212e703))
- **styles:** improves contrast of Link when in hover state ([#890](https://github.com/dequelabs/cauldron/issues/890)) ([6f23ee6](https://github.com/dequelabs/cauldron/commit/6f23ee63801a93f9f0dfc98af4f79e290bd43008))
- **styles:** overwrote base button font-family ([#888](https://github.com/dequelabs/cauldron/issues/888)) ([97d5203](https://github.com/dequelabs/cauldron/commit/97d52033e140d2428c2c37768f1ad9cc46d68d93))
- added icon size variable and applied to current icons ([#920](https://github.com/dequelabs/cauldron/issues/920)) ([4f3537b](https://github.com/dequelabs/cauldron/commit/4f3537bf8cdad203bd17793bf86ea42aa22c05be))
- page title is not updated when navigating directly to a component page ([#816](https://github.com/dequelabs/cauldron/issues/816)) ([c1a938f](https://github.com/dequelabs/cauldron/commit/c1a938fbab80519b229e1c6eea846b952d1f06c6))
- remove base TableHeader from sort styles ([#882](https://github.com/dequelabs/cauldron/issues/882)) ([be2baed](https://github.com/dequelabs/cauldron/commit/be2baed500b04b8f42158ed1de3a4e3b3960e840))
- updated breadcrumbs to wrap at low content consistently ([#897](https://github.com/dequelabs/cauldron/issues/897)) ([a1912d7](https://github.com/dequelabs/cauldron/commit/a1912d733ca66779e793a932852b3dadcf8662e0))
- updated links within paragraphs to use dynamic link color ([#896](https://github.com/dequelabs/cauldron/issues/896)) ([905c1ed](https://github.com/dequelabs/cauldron/commit/905c1ed130287688bc3949af577f2ef1b7eb9554))
- use a span instead of div for offscreen text ([#893](https://github.com/dequelabs/cauldron/issues/893)) ([f7bc1da](https://github.com/dequelabs/cauldron/commit/f7bc1da2df2023c5270b947659dc37cf49afe89e)), closes [#834](https://github.com/dequelabs/cauldron/issues/834)

## [5.1.0](https://github.com/dequelabs/cauldron/compare/v5.0.0...v5.1.0) (2023-04-04)

### Features

- **app:** add new spacing and colour variables ([#876](https://github.com/dequelabs/cauldron/issues/876)) ([f7af206](https://github.com/dequelabs/cauldron/commit/f7af2061c4314f69641af80c9f5bfffee8399f74))
- **icon:** add hashtag icon ([#953](https://github.com/dequelabs/cauldron/issues/953)) ([8d67f3f](https://github.com/dequelabs/cauldron/commit/8d67f3f39d75af259bea0e88437da019358af74e))
- **icon:** add Linkedin, Twitter and Github ([#966](https://github.com/dequelabs/cauldron/issues/966)) ([e571172](https://github.com/dequelabs/cauldron/commit/e57117296a44704278cb347138bc5b7f249c1fbf))
- **react:** allow pagination labels to take react nodes ([#956](https://github.com/dequelabs/cauldron/issues/956)) ([655da6e](https://github.com/dequelabs/cauldron/commit/655da6e04d8fd20a817a8325c5c2f2ce7aa93449))
- **react:** allow scrollability of Code component to be configured, auto-add tab-index to scrollable Code elements ([#996](https://github.com/dequelabs/cauldron/issues/996)) ([9b2de96](https://github.com/dequelabs/cauldron/commit/9b2de96a4469f97fa52a1a86b849c65c1de67450))
- **styles:** expose panel padding through a --panel-padding variable ([#921](https://github.com/dequelabs/cauldron/issues/921)) ([a361f9c](https://github.com/dequelabs/cauldron/commit/a361f9c70fc67df10d6707338e3b9f9fc632a143))
- **styles:** Replace variable focus light with a value that has higher color contrast ([#894](https://github.com/dequelabs/cauldron/issues/894)) ([e4949a7](https://github.com/dequelabs/cauldron/commit/e4949a7d22aba0e718af753d1316f5477f7096cd))
- **Toast:** make non-dismissible toasts positioned statically ([#959](https://github.com/dequelabs/cauldron/issues/959)) ([147f3dd](https://github.com/dequelabs/cauldron/commit/147f3dd9a4efc35e60d3af6b0c858937602145cd))
- Add share nodes icon ([#891](https://github.com/dequelabs/cauldron/issues/891)) ([ad01530](https://github.com/dequelabs/cauldron/commit/ad0153055f5c7511de647aa6bf69df9c095292e4))

### Bug Fixes

- **react:** ensure that Dialog and Toast components cleanup on unmount ([#1003](https://github.com/dequelabs/cauldron/issues/1003)) ([07163da](https://github.com/dequelabs/cauldron/commit/07163dabeca00347db6d6837797619d4c1827793))
- **react:** fix Breadcrumb separator using incorrect type; update to v2 documentation ([#983](https://github.com/dequelabs/cauldron/issues/983)) ([336beca](https://github.com/dequelabs/cauldron/commit/336beca10aa12b621e3d9d4788b1ec19566d2502))
- fix aria-hidden not toggling when Alert closes ([#986](https://github.com/dequelabs/cauldron/issues/986)) ([a8bd3cf](https://github.com/dequelabs/cauldron/commit/a8bd3cf0f8b2a1937fd795d19041f4757eeb442f))
- updated details to wrap text at smaller widths ([#913](https://github.com/dequelabs/cauldron/issues/913)) ([f147108](https://github.com/dequelabs/cauldron/commit/f147108b31af57d9773fc4530742203298a3c563))
- **breadcrumbs:** Allow long items and links to break fluidly ([#965](https://github.com/dequelabs/cauldron/issues/965)) ([f3b5709](https://github.com/dequelabs/cauldron/commit/f3b5709c91cec9bca27319e36c518051693ee8c5))
- **NavBar:** adjust styling for nav items per Bobby ([#936](https://github.com/dequelabs/cauldron/issues/936)) ([a56de75](https://github.com/dequelabs/cauldron/commit/a56de75e006256b8831d2a38b9afc6789d2ab90d))
- **OptionsMenu:** add spacing between focus outline and border ([#878](https://github.com/dequelabs/cauldron/issues/878)) ([ce15231](https://github.com/dequelabs/cauldron/commit/ce15231fee7ef6e5d8601786abe8af9e7dd5d7e2))
- **react:** correct pagination labels prop type ([#963](https://github.com/dequelabs/cauldron/issues/963)) ([f2e189b](https://github.com/dequelabs/cauldron/commit/f2e189b3b76442733f44636551f359941e6d2899))
- **react:** Make TwoColumnPanel wrap to prevent content from getting cut out ([#952](https://github.com/dequelabs/cauldron/issues/952)) ([ca04237](https://github.com/dequelabs/cauldron/commit/ca042373c80f1e08fd39508828df7830ceb9a9c4))
- **react:** only render icon button label where it is needed ([#962](https://github.com/dequelabs/cauldron/issues/962)) ([2e05a9c](https://github.com/dequelabs/cauldron/commit/2e05a9cc382d5a0908af6b38a9bfc46fa01b573c))
- allow word break and add max width to tooltip ([#948](https://github.com/dequelabs/cauldron/issues/948)) ([0645c1f](https://github.com/dequelabs/cauldron/commit/0645c1f3dfc3cdbd34ee7626ad16abece1935d75))
- fix overflow behavior of Select component ([#942](https://github.com/dequelabs/cauldron/issues/942)) ([390f5b1](https://github.com/dequelabs/cauldron/commit/390f5b18cfbdea30db2c0b083b66123d0721e78d))
- **react:** maintain focus on pagination button when last or first page is reached ([#937](https://github.com/dequelabs/cauldron/issues/937)) ([9ce8300](https://github.com/dequelabs/cauldron/commit/9ce83000b2a9b360f0d8303ae3a147c60a7101f5))
- **styles:** allow Tag to adjust width based on content ([#927](https://github.com/dequelabs/cauldron/issues/927)) ([1e5b9b0](https://github.com/dequelabs/cauldron/commit/1e5b9b01a8723ad0356a854a9b49a164878fa57b))
- **styles:** allow two column panel content to scroll ([#929](https://github.com/dequelabs/cauldron/issues/929)) ([de1da7f](https://github.com/dequelabs/cauldron/commit/de1da7f87f6c6aab3c2770b96b8029ae5212e703))
- **styles:** improves contrast of Link when in hover state ([#890](https://github.com/dequelabs/cauldron/issues/890)) ([6f23ee6](https://github.com/dequelabs/cauldron/commit/6f23ee63801a93f9f0dfc98af4f79e290bd43008))
- **styles:** overwrote base button font-family ([#888](https://github.com/dequelabs/cauldron/issues/888)) ([97d5203](https://github.com/dequelabs/cauldron/commit/97d52033e140d2428c2c37768f1ad9cc46d68d93))
- added icon size variable and applied to current icons ([#920](https://github.com/dequelabs/cauldron/issues/920)) ([4f3537b](https://github.com/dequelabs/cauldron/commit/4f3537bf8cdad203bd17793bf86ea42aa22c05be))
- page title is not updated when navigating directly to a component page ([#816](https://github.com/dequelabs/cauldron/issues/816)) ([c1a938f](https://github.com/dequelabs/cauldron/commit/c1a938fbab80519b229e1c6eea846b952d1f06c6))
- remove base TableHeader from sort styles ([#882](https://github.com/dequelabs/cauldron/issues/882)) ([be2baed](https://github.com/dequelabs/cauldron/commit/be2baed500b04b8f42158ed1de3a4e3b3960e840))
- updated breadcrumbs to wrap at low content consistently ([#897](https://github.com/dequelabs/cauldron/issues/897)) ([a1912d7](https://github.com/dequelabs/cauldron/commit/a1912d733ca66779e793a932852b3dadcf8662e0))
- updated links within paragraphs to use dynamic link color ([#896](https://github.com/dequelabs/cauldron/issues/896)) ([905c1ed](https://github.com/dequelabs/cauldron/commit/905c1ed130287688bc3949af577f2ef1b7eb9554))
- use a span instead of div for offscreen text ([#893](https://github.com/dequelabs/cauldron/issues/893)) ([f7bc1da](https://github.com/dequelabs/cauldron/commit/f7bc1da2df2023c5270b947659dc37cf49afe89e)), closes [#834](https://github.com/dequelabs/cauldron/issues/834)

## [5.0.0](https://github.com/dequelabs/cauldron/compare/v4.7.0...v5.0.0) (2023-01-26)

### ⚠ BREAKING CHANGES

- various variables have changed values (eg `--space-largest`).
- **react:** This makes it so that `onClose` is only called when the element is not controlled. If an author is currently depending on this behavior via a controlled component, `onClose` will no longer be closed when the `show` prop changes from `true` to `false`.

### Features

- **react:** Add "person running" icon ([#852](https://github.com/dequelabs/cauldron/issues/852)) ([c2f1f8f](https://github.com/dequelabs/cauldron/commit/c2f1f8ff237e8ae4dbd09c67c3bef01c6148a012)), closes [#851](https://github.com/dequelabs/cauldron/issues/851)
- **table:** create table footer component ([#864](https://github.com/dequelabs/cauldron/issues/864)) ([aee7d22](https://github.com/dequelabs/cauldron/commit/aee7d22774033b215fb2d77d4a9343ba698c9e1d))
- add accent-accessible-success color ([#842](https://github.com/dequelabs/cauldron/issues/842)) ([de38101](https://github.com/dequelabs/cauldron/commit/de381010b95d123a99cc8d7987b6932fc3e36417))
- add border variant for table component. ([#820](https://github.com/dequelabs/cauldron/issues/820)) ([082ddc6](https://github.com/dequelabs/cauldron/commit/082ddc6e90d038eb662d64a98876ebf838ed4ee1))
- **icon:** add link icon ([#821](https://github.com/dequelabs/cauldron/issues/821)) ([85b3cbc](https://github.com/dequelabs/cauldron/commit/85b3cbc0024d44f79bb0885b54996e1a9fa38cad))
- **react:** allow Toasts to not be dismissible ([#724](https://github.com/dequelabs/cauldron/issues/724)) ([8277faf](https://github.com/dequelabs/cauldron/commit/8277faf15836de35c9619c9f71a4e4170923c39e))

### Bug Fixes

- Integrate design review feedback ([#868](https://github.com/dequelabs/cauldron/issues/868)) ([a8a7180](https://github.com/dequelabs/cauldron/commit/a8a7180a175f2cfba568850a5252515df8041db5)), closes [#866](https://github.com/dequelabs/cauldron/issues/866)
- **IconButton:** Ensure anchor and button icons are aligned ([#847](https://github.com/dequelabs/cauldron/issues/847)) ([4a2a6ce](https://github.com/dequelabs/cauldron/commit/4a2a6cef46ae38bb871c7a460f661c95a319d03e))
- **pagination:** remove unnecessary margins ([#865](https://github.com/dequelabs/cauldron/issues/865)) ([c168abd](https://github.com/dequelabs/cauldron/commit/c168abdbf16cb7737d2a7b98b6fe78fe47ac3ff1))
- **react:** Use correct color for `person-running` icon ([#863](https://github.com/dequelabs/cauldron/issues/863)) ([f7f6318](https://github.com/dequelabs/cauldron/commit/f7f6318a79b59471b15f518f3825a86604d06fe9)), closes [#852](https://github.com/dequelabs/cauldron/issues/852)
- allow users to use thin link button ([#849](https://github.com/dequelabs/cauldron/issues/849)) ([299bd7a](https://github.com/dequelabs/cauldron/commit/299bd7ab627b989deae32386f24f9f1f40ee1e55))
- GitHub icon invisible on smaller screens ([#808](https://github.com/dequelabs/cauldron/issues/808)) ([6078288](https://github.com/dequelabs/cauldron/commit/60782888daab263a83724252e8891c1317da2c89))
- update css variable for moderate/serious ([#859](https://github.com/dequelabs/cauldron/issues/859)) ([4b3c1d5](https://github.com/dequelabs/cauldron/commit/4b3c1d5921cfd319f28479f5eff9a26f45913f83))
- use `--link-hover-color` on `.Link:hover` ([#843](https://github.com/dequelabs/cauldron/issues/843)) ([1e87412](https://github.com/dequelabs/cauldron/commit/1e874120b9055a40629469281a8469c3efef7f90))
- **app:** ensure tooltips are not displayed behind a dialog ([#735](https://github.com/dequelabs/cauldron/issues/735)) ([6a77ef1](https://github.com/dequelabs/cauldron/commit/6a77ef18002b5c019ebb8b179d8a92f8caf13926))
- **docs:** Ensures alert buttons do not overlap ([#770](https://github.com/dequelabs/cauldron/issues/770)) ([dcc3921](https://github.com/dequelabs/cauldron/commit/dcc3921f2bae7576de0c594738436eacb7ad20a0))
- **docs:** Ensures content doesn't get cutoff in prop docs tables ([#775](https://github.com/dequelabs/cauldron/issues/775)) ([aa673cb](https://github.com/dequelabs/cauldron/commit/aa673cb51cfb6eb358017710a07ec564a19884c9))
- **docs:** Gives table demo delete buttons unique names ([#773](https://github.com/dequelabs/cauldron/issues/773)) ([2b81cae](https://github.com/dequelabs/cauldron/commit/2b81cae79513c3ce6c6d2a2f59746c6b27d53852))
- **docs:** use Demo component for ProgressBar ([#799](https://github.com/dequelabs/cauldron/issues/799)) ([15273d7](https://github.com/dequelabs/cauldron/commit/15273d742a4bc2359dd9e757d1c0277637b1d2fc))
- **LoadeOverlay:** export LoaderOverlayProps interface ([4571ec6](https://github.com/dequelabs/cauldron/commit/4571ec6b4913806add9c2da7d4d31f2202298c48))
- **LoaderOverlay:** export LoaderOverlayProps interface ([#812](https://github.com/dequelabs/cauldron/issues/812)) ([2930b9c](https://github.com/dequelabs/cauldron/commit/2930b9c874caaa93990cc175c7e955c289f2cd1c))
- **react:** change div element to span in Icon component ([#795](https://github.com/dequelabs/cauldron/issues/795)) ([61754b2](https://github.com/dequelabs/cauldron/commit/61754b20d7a4ca320d0600047c0b959dd1427a4d))
- **react:** change div to span inside of ExpandCollapse ([#818](https://github.com/dequelabs/cauldron/issues/818)) ([ded5fda](https://github.com/dequelabs/cauldron/commit/ded5fdafa720d19cc47b2e7b51f61437a37a3e6b)), closes [#224](https://github.com/dequelabs/cauldron/issues/224)
- **react:** Do not require `navProps` in `<SideBar>` ([#781](https://github.com/dequelabs/cauldron/issues/781)) ([937cd46](https://github.com/dequelabs/cauldron/commit/937cd46edcf6b6ae3bd4796cbb3f47707b09ab69))
- **react:** ensure check-circle icon meets color-constrast requirements ([#736](https://github.com/dequelabs/cauldron/issues/736)) ([b6bfee0](https://github.com/dequelabs/cauldron/commit/b6bfee024f465ff4c1270aa07aeb8a24f90658e6))
- **react:** expose setCurrentPage method from usePagination Hook for components to manage case sensitive pagination ([5f6e6cb](https://github.com/dequelabs/cauldron/commit/5f6e6cb25e2a92e87c3d56cd9e24f8a5d49ecbb7))
- **react:** fix issue where ref property was getting clobberd on <Tab> ([#728](https://github.com/dequelabs/cauldron/issues/728)) ([d45d734](https://github.com/dequelabs/cauldron/commit/d45d7341ec7b14ea3aa6c77750c972be6ca091c1))
- **react:** only call onClose one per user event ([#698](https://github.com/dequelabs/cauldron/issues/698)) ([ab33163](https://github.com/dequelabs/cauldron/commit/ab3316389eb7f8b102123a2076e69bdd0914208f)), closes [#694](https://github.com/dequelabs/cauldron/issues/694)
- **react:** use CustomEvent for tooltip events ([#824](https://github.com/dequelabs/cauldron/issues/824)) ([3ba9dc2](https://github.com/dequelabs/cauldron/commit/3ba9dc2a80bf52567c00361f9bddbe4ab6afa154))
- **styles:** correct axe issue colors ([#729](https://github.com/dequelabs/cauldron/issues/729)) ([683b333](https://github.com/dequelabs/cauldron/commit/683b3330d09efa9dfc0400676a19613c1d62710f))
- **styles:** do not shift content when input elements gain focus ([#737](https://github.com/dequelabs/cauldron/issues/737)) ([6d72e2e](https://github.com/dequelabs/cauldron/commit/6d72e2eb50d5abfbc4b8b4d59fc7b089cace9531))
- **styles:** Ensures dark mode RadioCardGroup selected icon meets contrast requirements ([#779](https://github.com/dequelabs/cauldron/issues/779)) ([6ad2f51](https://github.com/dequelabs/cauldron/commit/6ad2f51b9ae7cc0d75c5048e8cf21eb409fe8d38)), closes [#778](https://github.com/dequelabs/cauldron/issues/778)
- **styles:** fix accordion background colors ([#725](https://github.com/dequelabs/cauldron/issues/725)) ([e34d0aa](https://github.com/dequelabs/cauldron/commit/e34d0aa19d0ee1f6a2f9b18172e95983733a57cb))
- **styles:** fix tooltip arrow positioning when zoomed ([#750](https://github.com/dequelabs/cauldron/issues/750)) ([26021ae](https://github.com/dequelabs/cauldron/commit/26021aeac4b4ded346950ae5e2564b22cd76bf54))
- **styles:** remove unnecessary specificity for accordion styles ([#723](https://github.com/dequelabs/cauldron/issues/723)) ([1a47074](https://github.com/dequelabs/cauldron/commit/1a47074dc2d6644c8a4ba9d7059c316e3f11f97b))
- **styles:** use css variables for big tooltip font size and padding ([#810](https://github.com/dequelabs/cauldron/issues/810)) ([fa8e54c](https://github.com/dequelabs/cauldron/commit/fa8e54c533a55ae2c5164802675a6a3fbf8fa985))
- **typo:** descending misspelled ([#782](https://github.com/dequelabs/cauldron/issues/782)) ([87de5e6](https://github.com/dequelabs/cauldron/commit/87de5e625038316bcc501d848398be03d642ca08))
- pagination sizing bug ([3e2417d](https://github.com/dequelabs/cauldron/commit/3e2417dc3aa151c0009b15e5a7511a3a16a11cc0))
- upgrade ts-node to fix coverage reports ([#719](https://github.com/dequelabs/cauldron/issues/719)) ([5fcb970](https://github.com/dequelabs/cauldron/commit/5fcb9709fdafea00568d2277af4686c994c7a365))

## [4.7.0](https://github.com/dequelabs/cauldron/compare/v4.6.0...v4.7.0) (2022-07-29)

### Features

- **react:** add `clipboard` icon ([#699](https://github.com/dequelabs/cauldron/issues/699)) ([6b49f78](https://github.com/dequelabs/cauldron/commit/6b49f7831d749f012337f49ea019fec02ab70c7a))
- **react:** add `export-solid` icon ([#701](https://github.com/dequelabs/cauldron/issues/701)) ([18f99f9](https://github.com/dequelabs/cauldron/commit/18f99f9bf64fc22c25ba8e115d3b36b349956f75))
- **react:** add `question-circle-clear` icon ([#709](https://github.com/dequelabs/cauldron/issues/709)) ([74cbb93](https://github.com/dequelabs/cauldron/commit/74cbb93c6543ca200c82d95bba6c1c0a6b0ffabf))
- **react:** allow custom media query to be set for the TwoColumnPanel collapsing ([#710](https://github.com/dequelabs/cauldron/issues/710)) ([550e6a8](https://github.com/dequelabs/cauldron/commit/550e6a8eb5afaf0311458cd5b2273a7aa1961d39))
- **react,styles:** adds thin modifier to pagination ([#705](https://github.com/dequelabs/cauldron/issues/705)) ([53b76d5](https://github.com/dequelabs/cauldron/commit/53b76d5eecb7c0ec5f652e6b9bc5e55b9975d2a0))
- **styles:** update tooltip styles to support dark theme ([#704](https://github.com/dequelabs/cauldron/issues/704)) ([0ff6cd9](https://github.com/dequelabs/cauldron/commit/0ff6cd9464be2743b5f42536b939c9909871d75f))

### Bug Fixes

- **react:** add types to Pagination onClick props ([#717](https://github.com/dequelabs/cauldron/issues/717)) ([562ed45](https://github.com/dequelabs/cauldron/commit/562ed45b1d70f98723477a784ea5f5f62ce65e22))
- **react:** fix issue where accordion would not pass through props correctly ([#713](https://github.com/dequelabs/cauldron/issues/713)) ([9fd91f4](https://github.com/dequelabs/cauldron/commit/9fd91f42fb350a880f00f4b70ee9f6372c84c13d))
- **react:** fixes incorrect PropType and TypeScript interfaces ([#697](https://github.com/dequelabs/cauldron/issues/697)) ([120c94c](https://github.com/dequelabs/cauldron/commit/120c94c7e7b8d56f2ac83382307a1922d6440ba0))
- **styles:** remove right margin from right most pagination button ([#711](https://github.com/dequelabs/cauldron/issues/711)) ([8df85c5](https://github.com/dequelabs/cauldron/commit/8df85c5f36b91e7c46eb916abe831934fcf09000))

## [4.6.0](https://github.com/dequelabs/cauldron/compare/v4.5.0...v4.6.0) (2022-07-12)

### Features

- **styles:** implement dark theme and updated design for options menu dropdown ([#691](https://github.com/dequelabs/cauldron/issues/691)) ([21294bb](https://github.com/dequelabs/cauldron/commit/21294bb6aa8bf21a15461f8326637ee47230eeb2))
- adds an accordion component to library ([#669](https://github.com/dequelabs/cauldron/issues/669)) ([7fd7d09](https://github.com/dequelabs/cauldron/commit/7fd7d095bc8c85c5369371baaf74c7300c578fd2))
- **button:** add option to render as tag ([#674](https://github.com/dequelabs/cauldron/issues/674)) ([9a1593a](https://github.com/dequelabs/cauldron/commit/9a1593aecc8f24bdc5c5f515d9726b42a9c241c5))
- **components:** RadioCardGroup ([#663](https://github.com/dequelabs/cauldron/issues/663)) ([7f1627e](https://github.com/dequelabs/cauldron/commit/7f1627ef017552b049559889d55d00e80feb73e1))
- **pagination:** create usePagination hook ([#662](https://github.com/dequelabs/cauldron/issues/662)) ([7f6a304](https://github.com/dequelabs/cauldron/commit/7f6a304aa63b83454e15425cd52f94651abafa17))
- **react:** add `filter-solid` icon ([#688](https://github.com/dequelabs/cauldron/issues/688)) ([ed40128](https://github.com/dequelabs/cauldron/commit/ed401288361bbe9dd90f9afb959bca60df1349d9))
- **react:** add `recycle-square` icon ([#679](https://github.com/dequelabs/cauldron/issues/679)) ([ca48f72](https://github.com/dequelabs/cauldron/commit/ca48f72e5eedac0258b71bdf9549f6e3da93e6b5))
- **react:** add play icon ([#683](https://github.com/dequelabs/cauldron/issues/683)) ([cc78a93](https://github.com/dequelabs/cauldron/commit/cc78a93efb85d21e7d6491a483cf87f2fe4cd2f7))
- **styles:** add axe-core issue impact colors ([#673](https://github.com/dequelabs/cauldron/issues/673)) ([959f5b1](https://github.com/dequelabs/cauldron/commit/959f5b11b818227093c7f2fa2c986d820efec4f7))

### Bug Fixes

- **BreadcrumbLink:** TS would not allow href attribute on component ([#655](https://github.com/dequelabs/cauldron/issues/655)) ([d5614ca](https://github.com/dequelabs/cauldron/commit/d5614ca74a07dd3a5a5a20ba6fcab5e535d276ac))
- **RadioCardGroup:** use `flex-end` instead of `end` for checked card ([#677](https://github.com/dequelabs/cauldron/issues/677)) ([f4c1c3d](https://github.com/dequelabs/cauldron/commit/f4c1c3dd94db23e4b07a1fd3e2df376727e6a315))
- **react:** Allow usage with React v18 ([#678](https://github.com/dequelabs/cauldron/issues/678)) ([a80cb0b](https://github.com/dequelabs/cauldron/commit/a80cb0bbe2e1aaf62fb280d569e3210af1a43806)), closes [#555](https://github.com/dequelabs/cauldron/issues/555) [#631](https://github.com/dequelabs/cauldron/issues/631)
- **react:** only allow a single options menu to be open at one time ([#693](https://github.com/dequelabs/cauldron/issues/693)) ([c21fc13](https://github.com/dequelabs/cauldron/commit/c21fc13b9ddbddaca79e8a7a943f8a3b10755b82))
- **react:** Support React 18 types ([#676](https://github.com/dequelabs/cauldron/issues/676)) ([16adb90](https://github.com/dequelabs/cauldron/commit/16adb90060f3962eb6a7df4bce421c1dd8f056b3))
- **styles:** correct variable name of css variable ([#687](https://github.com/dequelabs/cauldron/issues/687)) ([fa9f1d6](https://github.com/dequelabs/cauldron/commit/fa9f1d61d09ff56b358f842c3ee388b79c3483bc))

## [4.5.0](https://github.com/dequelabs/cauldron/compare/v4.4.0...v4.5.0) (2022-05-17)

### Features

- **react:** Add `ref` support to `<Loader/>` ([#651](https://github.com/dequelabs/cauldron/issues/651)) ([f8ca4e9](https://github.com/dequelabs/cauldron/commit/f8ca4e9b0465f085394206878ceff0d4c39fb290))
- add ref forwarding to Panel component ([#649](https://github.com/dequelabs/cauldron/issues/649)) ([77fc218](https://github.com/dequelabs/cauldron/commit/77fc21838a462f7403013c8c121ea2db7f1f1071))

### Bug Fixes

- **react:** ensure that sibling elements get correctly hidden when setting focusTrap on overlay loader ([#656](https://github.com/dequelabs/cauldron/issues/656)) ([2f777a4](https://github.com/dequelabs/cauldron/commit/2f777a4317d0aa51db0e66c1749a9f5488b9eed4))

## [4.4.0](https://github.com/dequelabs/cauldron/compare/v4.3.0...v4.4.0) (2022-05-09)

### Features

- **react:** allow checkbox or radio label and/or description to be a react node ([#645](https://github.com/dequelabs/cauldron/issues/645)) ([9df9e64](https://github.com/dequelabs/cauldron/commit/9df9e64fe5d7b9f9ab200bfd663cf97b48efe816))
- **react:** allow LoaderOverlay to be used as a focus trap ([#644](https://github.com/dequelabs/cauldron/issues/644)) ([b37b4fb](https://github.com/dequelabs/cauldron/commit/b37b4fbdac5ae095fd10f8eed23f917eefbea438))
- allow a node to be passed in as an IconButton label ([#643](https://github.com/dequelabs/cauldron/issues/643)) ([cd53f1d](https://github.com/dequelabs/cauldron/commit/cd53f1dd1f3f6832fd13abb67a738829167692dd))
- **PanelTrigger:** add icon override ([#634](https://github.com/dequelabs/cauldron/issues/634)) ([4881208](https://github.com/dequelabs/cauldron/commit/4881208cd30f552838238d2e4ee692413e0ac4b9))
- **react:** add dropper icon ([#637](https://github.com/dequelabs/cauldron/issues/637)) ([9d2b7bb](https://github.com/dequelabs/cauldron/commit/9d2b7bb935e642a0d20b7aca769e01185556ecdc))
- **react:** add skip link to 2 column panel ([#621](https://github.com/dequelabs/cauldron/issues/621)) ([ee347cd](https://github.com/dequelabs/cauldron/commit/ee347cd510fb7914d449c11a5c4f2d8f687e3ab5))
- **react:** allow tabindex to be set for code component ([#626](https://github.com/dequelabs/cauldron/issues/626)) ([2f07202](https://github.com/dequelabs/cauldron/commit/2f0720271472ac6c9f57c5f52127eb545b0ffe57))

### Bug Fixes

- correct default sort announcement ([#639](https://github.com/dequelabs/cauldron/issues/639)) ([9ab9fc6](https://github.com/dequelabs/cauldron/commit/9ab9fc67e79eaff6e0847da0c43ded85be88fb74))
- correct top bar padding ([#641](https://github.com/dequelabs/cauldron/issues/641)) ([e230285](https://github.com/dequelabs/cauldron/commit/e230285346afd425019206901089ec2cde6eedab))
- **styles:** allow buttons to wrap ([#618](https://github.com/dequelabs/cauldron/issues/618)) ([bb49adf](https://github.com/dequelabs/cauldron/commit/bb49adf868099f2d828c3ce9a326bfbc4f093b11))

## [4.3.0](https://github.com/dequelabs/cauldron/compare/v4.2.1...v4.3.0) (2022-04-06)

### Features

- **icons:** add minus ([#611](https://github.com/dequelabs/cauldron/issues/611)) ([abded4e](https://github.com/dequelabs/cauldron/commit/abded4e2c730f6716abab598eccbc2a066b97cbf))
- **react:** announce changes to sort on sortable TableHeaders ([#622](https://github.com/dequelabs/cauldron/issues/622)) ([01c786a](https://github.com/dequelabs/cauldron/commit/01c786aea73440a6aedc9b79af2944b974d23b1d))

### Bug Fixes

- **react:** create useSharedRef util to share refs on forwardRef functional components ([#597](https://github.com/dequelabs/cauldron/issues/597)) ([d153945](https://github.com/dequelabs/cauldron/commit/d15394566685da7ff50bb70924be80d316834bc4))
- **skip-link:** fix skip-link styles with new design ([#607](https://github.com/dequelabs/cauldron/issues/607)) ([f766f9d](https://github.com/dequelabs/cauldron/commit/f766f9dd496d75b7649bfe79b81bae853e0d9e47))
- **styles:** fix thin buttons being too large ([#613](https://github.com/dequelabs/cauldron/issues/613)) ([62c9172](https://github.com/dequelabs/cauldron/commit/62c917271fd30df2e4e65c8eb421578ae20f373c))

### [4.2.1](https://github.com/dequelabs/cauldron/compare/v4.2.0...v4.2.1) (2022-03-31)

### Bug Fixes

- **styles:** fix thin buttons being too large ([#613](https://github.com/dequelabs/cauldron/issues/613)) ([a5ffb23](https://github.com/dequelabs/cauldron/commit/a5ffb233b64f9aca3971ca47ed795185b224d155))

## [4.2.0](https://github.com/dequelabs/cauldron/compare/v4.1.0...v4.2.0) (2022-03-31)

### Features

- **react,styles:** add two-column panel component ([#501](https://github.com/dequelabs/cauldron/issues/501)) ([42326e2](https://github.com/dequelabs/cauldron/commit/42326e21000e387405a0cba1635d560125188fd2))
- add support for button-secondary to link ([#540](https://github.com/dequelabs/cauldron/issues/540)) ([30f2d0e](https://github.com/dequelabs/cauldron/commit/30f2d0e2cf22191c8aace359a01b74bbebd9a788))

### Bug Fixes

- **react:** ensure browser environment before accessing browser-related objects ([76098bb](https://github.com/dequelabs/cauldron/commit/76098bb857a95e55b67af7359ed2d69b7ccd5cb6))
- **styles:** allow button text to wrap to prevent text from being cut off ([#601](https://github.com/dequelabs/cauldron/issues/601)) ([cb27434](https://github.com/dequelabs/cauldron/commit/cb274348a3f4833168f2facb70bfeecdd5faa1f7))
- **styles:** fix color contrast issue with toast dismiss button in dark theme ([#600](https://github.com/dequelabs/cauldron/issues/600)) ([ab60e8d](https://github.com/dequelabs/cauldron/commit/ab60e8dde0690bdb73033b09c14dface1fcd44ae))
- **styles:** fix issue which prevents navigation/tabstop in NVDA/Chrome on Checkboxes/Radios ([#605](https://github.com/dequelabs/cauldron/issues/605)) ([20bef56](https://github.com/dequelabs/cauldron/commit/20bef56201b0081d86244aa1b4311f12f26c20c8))
- Add hover state to Table and correct Toast icon ([#554](https://github.com/dequelabs/cauldron/issues/554)) ([fe222ef](https://github.com/dequelabs/cauldron/commit/fe222ef4f6680d89579544dc243f1905cf10e21f))
- Add missing margin to TextField and Select ([#543](https://github.com/dequelabs/cauldron/issues/543)) ([a93171d](https://github.com/dequelabs/cauldron/commit/a93171df9a0bce5bfd89471440211de631c0685c))
- added prop to handle moving focus to loader overlay on initial render; updated readme ([#562](https://github.com/dequelabs/cauldron/issues/562)) ([a5dcfee](https://github.com/dequelabs/cauldron/commit/a5dcfeed1f026051b322d5dff4ba12dba58d1197))
- fix issue with tooltip not updating placement ([#547](https://github.com/dequelabs/cauldron/issues/547)) ([3eec066](https://github.com/dequelabs/cauldron/commit/3eec06603cd2a560833d8ff7bcfe116fd6880e42))
- **react:** Allow `Step` to accept any LI props ([#519](https://github.com/dequelabs/cauldron/issues/519)) ([50e983d](https://github.com/dequelabs/cauldron/commit/50e983d09ca59859c5abce7bbb562c393711fb39))
- **styles:** fix unnecessary border from lists inside of cards ([#535](https://github.com/dequelabs/cauldron/issues/535)) ([e368ef0](https://github.com/dequelabs/cauldron/commit/e368ef0b63846b521fafef3906f6fb92119998d5))
- do not reserve space for tooltip when hidden ([#534](https://github.com/dequelabs/cauldron/issues/534)) ([26257ad](https://github.com/dequelabs/cauldron/commit/26257ad7b14b41d2b9a54421d3e1c12f6262bc2a))
- Make Table width uneven ([#537](https://github.com/dequelabs/cauldron/issues/537)) ([ab3e71e](https://github.com/dequelabs/cauldron/commit/ab3e71e6782b93de9b9d3ac9e3002d8e914fde59))
- **react:** use correct grammar for pagination start/end text ([#536](https://github.com/dequelabs/cauldron/issues/536)) ([d1059d0](https://github.com/dequelabs/cauldron/commit/d1059d02889e27c2cc421b282dcb789917d65331))
- Make Panel heading optional ([#530](https://github.com/dequelabs/cauldron/issues/530)) ([49b3b90](https://github.com/dequelabs/cauldron/commit/49b3b9092b3a38c603a1b6be17fc193a20fbd64f))

## [4.1.0](https://github.com/dequelabs/cauldron/compare/v4.0.0...v4.1.0) (2022-01-26)

### Features

- **checkbox:** add labelDescription prop ([#529](https://github.com/dequelabs/cauldron/issues/529)) ([9538a95](https://github.com/dequelabs/cauldron/commit/9538a95806de37130dcc5f12be3d466de423834d))
- **radiogroup:** add labelDescription prop to radio items ([#514](https://github.com/dequelabs/cauldron/issues/514)) ([78d6a74](https://github.com/dequelabs/cauldron/commit/78d6a7430df952abf22abcdfdcc6afea5e0bf42a))
- Add resend Icon ([#526](https://github.com/dequelabs/cauldron/issues/526)) ([2be1dbd](https://github.com/dequelabs/cauldron/commit/2be1dbdae5765eacd919f4e87750285cba2a90e4))
- Make Table support sorting ([#511](https://github.com/dequelabs/cauldron/issues/511)) ([1402758](https://github.com/dequelabs/cauldron/commit/1402758369646d8db11a1776b8ae212775f809a0))

### Bug Fixes

- **docs:** fix positive tabIndex for breadcrumb docs ([#523](https://github.com/dequelabs/cauldron/issues/523)) ([debe968](https://github.com/dequelabs/cauldron/commit/debe968f524759ed9d9653114233a217c4db7754))
- **react:** Do not require build-time dependencies in production ([#517](https://github.com/dequelabs/cauldron/issues/517)) ([5854bd2](https://github.com/dequelabs/cauldron/commit/5854bd2a944432b2f591d4ed9978c662d443be37))

## [4.0.0](https://github.com/dequelabs/cauldron/compare/v3.0.0...v4.0.0) (2022-01-12)

### ⚠ BREAKING CHANGES

- The panel implementation has been replaced, including removing props that are not used in the new implementation

- renamed Panel to IssuePanel

- added id and dark theme support

### Features

- **react,styles:** add breadcrumb component ([#502](https://github.com/dequelabs/cauldron/issues/502)) ([b917da5](https://github.com/dequelabs/cauldron/commit/b917da5bccef887d35d7d62e6c196a0062bc4de0))
- add collapsed prop to panel ([#499](https://github.com/dequelabs/cauldron/issues/499)) ([73d44d6](https://github.com/dequelabs/cauldron/commit/73d44d6822b3c80df2d7d82c1d44126827806306))
- **icon:** Adds magnifying glass icon ([#433](https://github.com/dequelabs/cauldron/issues/433)) ([03388ce](https://github.com/dequelabs/cauldron/commit/03388cec40afa0ca6035d6f731535b514e11cb31))
- **react:** add vertical orientation for tabs ([#496](https://github.com/dequelabs/cauldron/issues/496)) ([c221fa5](https://github.com/dequelabs/cauldron/commit/c221fa5734c40d18feaf180899572d9b90389ca9))
- **react:** Adds FieldWrap component ([#498](https://github.com/dequelabs/cauldron/issues/498)) ([10f975c](https://github.com/dequelabs/cauldron/commit/10f975c9d40650503d25bb72c93feef88212a491))
- **react:** implement new loader and variants ([#471](https://github.com/dequelabs/cauldron/issues/471)) ([f7d9078](https://github.com/dequelabs/cauldron/commit/f7d9078ab8013091fc862a34b0880e9026d71fd2))
- **react,styles:** Adds pagination component ([#485](https://github.com/dequelabs/cauldron/issues/485)) ([b5d7a8b](https://github.com/dequelabs/cauldron/commit/b5d7a8b305b36de04ec645c234b3f06c218059e0)), closes [#205](https://github.com/dequelabs/cauldron/issues/205)
- replaced the panel implementation with a new one to match our pattern library ([#469](https://github.com/dequelabs/cauldron/issues/469)) ([d864a72](https://github.com/dequelabs/cauldron/commit/d864a72a8242a3b521877eced3ceac2d8f9c7d9c))
- **react:** add onChange prop to tabs when the active tab changes ([#453](https://github.com/dequelabs/cauldron/issues/453)) ([8cb8a98](https://github.com/dequelabs/cauldron/commit/8cb8a98e6a4b7b6bb96c7b68e5a19ad1af61abb0))
- add Address component ([#434](https://github.com/dequelabs/cauldron/issues/434)) ([1470cc3](https://github.com/dequelabs/cauldron/commit/1470cc39447fbd0162834c1af2ff562f9031ca68))
- make IconButton polymorphic through 'as' prop ([#452](https://github.com/dequelabs/cauldron/issues/452)) ([41ff048](https://github.com/dequelabs/cauldron/commit/41ff04877188e78f400c7f53888efdc92d914685))

### Bug Fixes

- **react:** fix tooltip performance issue ([#505](https://github.com/dequelabs/cauldron/issues/505)) ([4fc5b1a](https://github.com/dequelabs/cauldron/commit/4fc5b1aba3ef2058e03d30ca50035a476c0afea9))
- fix loader ([#504](https://github.com/dequelabs/cauldron/issues/504)) ([3127dde](https://github.com/dequelabs/cauldron/commit/3127ddebe7d616863d47dcbe76cd4f30589db5fa))
- **react:** Ensure pagination items have accessible names in resting state ([#503](https://github.com/dequelabs/cauldron/issues/503)) ([00f53b5](https://github.com/dequelabs/cauldron/commit/00f53b5414fe700c3c77fefa8f13087cf1433053))
- **react:** ensure that icons are set with viewbox and standard height/width values ([#487](https://github.com/dequelabs/cauldron/issues/487)) ([766c5ec](https://github.com/dequelabs/cauldron/commit/766c5ece38164edebd29e7a194c65c6171b25347))
- Change focus outline colors for main ([#466](https://github.com/dequelabs/cauldron/issues/466)) ([da721d6](https://github.com/dequelabs/cauldron/commit/da721d6eb0bbb847c8f9d2a018638197a1d5ab8d))
- Move Error bottom margin to its parent components ([#450](https://github.com/dequelabs/cauldron/issues/450)) ([cfc2241](https://github.com/dequelabs/cauldron/commit/cfc2241921635d0198767e5dbd72d9123e2c2ce9))
- **react:** add missing viewbox attribute to svg icons ([#486](https://github.com/dequelabs/cauldron/issues/486)) ([eb6cb86](https://github.com/dequelabs/cauldron/commit/eb6cb861d44f46f9bea327b6e72a00030780d80e))
- **react:** fix incorrect icons being displayed in Safari ([#473](https://github.com/dequelabs/cauldron/issues/473)) ([0298c7b](https://github.com/dequelabs/cauldron/commit/0298c7b08477de4f0836fa4b40c45aaf641d0c24))
- **styles:** ensure that scrollbars match light/dark scheme ([#474](https://github.com/dequelabs/cauldron/issues/474)) ([4b645af](https://github.com/dequelabs/cauldron/commit/4b645af740e00c1553ec40bfb0615df133be1d9c))
- Add aria label to disabled IconButton ([#461](https://github.com/dequelabs/cauldron/issues/461)) ([c0257ce](https://github.com/dequelabs/cauldron/commit/c0257ce6b887b6d59f02ada34c66ef87cf1c7642))
- Add navProps to SideBar component ([#458](https://github.com/dequelabs/cauldron/issues/458)) ([4607c12](https://github.com/dequelabs/cauldron/commit/4607c1209bf02c0ee42d3e0f0117f89b45ec1481))
- Implement dark theme to Table ([#463](https://github.com/dequelabs/cauldron/issues/463)) ([43fb695](https://github.com/dequelabs/cauldron/commit/43fb6953b766c04926e8661824d97597c4696792))
- Implement dark theme to Tag ([#467](https://github.com/dequelabs/cauldron/issues/467)) ([dda42da](https://github.com/dequelabs/cauldron/commit/dda42da84e2b15bee272a3efa1dfc13e1b730896))
- Tag value font weight should be medium ([#468](https://github.com/dequelabs/cauldron/issues/468)) ([3e79109](https://github.com/dequelabs/cauldron/commit/3e79109a1e883d142fd7003d15af7a5618fa5de5))
- **docs:** gives skip nav a unique accessible name ([#439](https://github.com/dequelabs/cauldron/issues/439)) ([b96841e](https://github.com/dequelabs/cauldron/commit/b96841e1624ad6a41509921a68803d272b83301d))
- **docs:** Makes code blocks focusable regions to allow keyboard users to scroll them ([#440](https://github.com/dequelabs/cauldron/issues/440)) ([273deef](https://github.com/dequelabs/cauldron/commit/273deefc016d4b5bc0e283ac4ae4107246b5e617))
- **docs:** sets banner role on topbar to resolve axe-core issue ([#438](https://github.com/dequelabs/cauldron/issues/438)) ([5ac9722](https://github.com/dequelabs/cauldron/commit/5ac972286fae7df203ab3dd26ed21942eb8946ec))
- **react:** import cauldron namespace from types where needed ([#429](https://github.com/dequelabs/cauldron/issues/429)) ([400a919](https://github.com/dequelabs/cauldron/commit/400a919d600a09e233b20b245e62a1d4c5af7cd1))
- **react:** Only render form field error when field is erroneous ([#441](https://github.com/dequelabs/cauldron/issues/441)) ([db7b06b](https://github.com/dequelabs/cauldron/commit/db7b06bec599c452bdf9e54ef3d6ab013604aa29))
- **react:** Supports adding className to Tooltip ([#435](https://github.com/dequelabs/cauldron/issues/435)) ([d3e5ac4](https://github.com/dequelabs/cauldron/commit/d3e5ac47f4b024b6e4a774851ce3922096a2ef8b))
- **react:** update loader to address issues with being announced in JAWS ([#459](https://github.com/dequelabs/cauldron/issues/459)) ([ec8e93a](https://github.com/dequelabs/cauldron/commit/ec8e93ab612c6b101cba18f91fd80108d9d3ccc6))
- **Step:** Add an accessible name when using `tooltip={...}` ([#449](https://github.com/dequelabs/cauldron/issues/449)) ([c806c38](https://github.com/dequelabs/cauldron/commit/c806c385741baaec0346d417240175f23bd13f97)), closes [#445](https://github.com/dequelabs/cauldron/issues/445)
- **styles:** adjust styles of checkbox/radio to match set designs ([#418](https://github.com/dequelabs/cauldron/issues/418)) ([80ed76e](https://github.com/dequelabs/cauldron/commit/80ed76e756b6efbf9ad36d5f7fcfd675d65d53b8))
- **styles:** set close button for toast to have a minimum height of 24px ([#457](https://github.com/dequelabs/cauldron/issues/457)) ([c933786](https://github.com/dequelabs/cauldron/commit/c93378644f3a91eb4cf6f2b3f8e8bb4f615f3568))
- **styles:** update the link color to be set correctly for light/dark modes ([#465](https://github.com/dequelabs/cauldron/issues/465)) ([272c950](https://github.com/dequelabs/cauldron/commit/272c950a8031c2dd0d1787a66abeb10147f02a86))
- allow TableHeader to take th attributes and TableCell to take td attributes ([#444](https://github.com/dequelabs/cauldron/issues/444)) ([8523174](https://github.com/dequelabs/cauldron/commit/8523174cc1a78a081329effb0574ec06dc6719c0))
- Correct dialog content padding according to design ([#447](https://github.com/dequelabs/cauldron/issues/447)) ([b21ec32](https://github.com/dequelabs/cauldron/commit/b21ec32c6c6c029ab609a6c54850a7ec93612303))
- remove unused background color for disabled select ([#446](https://github.com/dequelabs/cauldron/issues/446)) ([58741b8](https://github.com/dequelabs/cauldron/commit/58741b89dbfec28225c87e636c8844b76e2716e5))
- render null instead of false in empty cases ([#443](https://github.com/dequelabs/cauldron/issues/443)) ([985ca49](https://github.com/dequelabs/cauldron/commit/985ca499af5186d6c815c6d9ee8b936367817808))
- Update description list component according to design ([#462](https://github.com/dequelabs/cauldron/issues/462)) ([3e83781](https://github.com/dequelabs/cauldron/commit/3e8378112f1cb1911c3c240ae7ef0dc0ea0bf37c))

### [3.0.1](https://github.com/dequelabs/cauldron/compare/v3.0.0...v3.0.1) (2021-11-17)

### Bug Fixes

- **react:** import cauldron namespace from types where needed ([#429](https://github.com/dequelabs/cauldron/issues/429)) ([400a919](https://github.com/dequelabs/cauldron/commit/400a919d600a09e233b20b245e62a1d4c5af7cd1))

## [3.0.0](https://github.com/dequelabs/cauldron/compare/v2.0.0...v3.0.0) (2021-11-15)

### ⚠ BREAKING CHANGES

- TabPanels are no longer TabList's children

### Features

- Add copy Icon ([#392](https://github.com/dequelabs/cauldron/issues/392)) ([54804ad](https://github.com/dequelabs/cauldron/commit/54804ad76e21092706787092532da8aad188e976))
- Add NavBar component ([#387](https://github.com/dequelabs/cauldron/issues/387)) ([f2f0263](https://github.com/dequelabs/cauldron/commit/f2f0263b4fc62fdf9995455d2c699ca01069922b)), closes [#388](https://github.com/dequelabs/cauldron/issues/388)
- add ProgressBar component ([#378](https://github.com/dequelabs/cauldron/issues/378)) ([b052ac2](https://github.com/dequelabs/cauldron/commit/b052ac25b736059212d69dc924da7a28eea39308))
- **Card:** Add simple variant. ([#365](https://github.com/dequelabs/cauldron/issues/365)) ([c59d861](https://github.com/dequelabs/cauldron/commit/c59d86102e311399a92f07a95815a6acc960765e))
- **docs:** set theme to user's preference (based on prefers-color-scheme) and persist changes to local storage ([#381](https://github.com/dequelabs/cauldron/issues/381)) ([2844ef8](https://github.com/dequelabs/cauldron/commit/2844ef8e6c5aa137858fabdf79c3390c8725793c))
- Add new Tabs component ([#350](https://github.com/dequelabs/cauldron/issues/350)) ([b30e4f3](https://github.com/dequelabs/cauldron/commit/b30e4f33196cffbd6edba47b46fc16e3496a5e1b))
- Add recycle and info square icons ([#374](https://github.com/dequelabs/cauldron/issues/374)) ([6995122](https://github.com/dequelabs/cauldron/commit/6995122ff8a2ac79e53eec11cc44b719b7423263))
- Adds robot icon (dark/light theme support) ([#376](https://github.com/dequelabs/cauldron/issues/376)) ([e2891e8](https://github.com/dequelabs/cauldron/commit/e2891e891957ed8d28ca2faabbadaf2d1e687d5d))
- Dark theme support for checkbuttons/radios/stepper ([#328](https://github.com/dequelabs/cauldron/issues/328)) ([22e43f3](https://github.com/dequelabs/cauldron/commit/22e43f33ebe5981458ade4de27a798a529f06b7d))
- Implement dark theme for Select and TextField ([#366](https://github.com/dequelabs/cauldron/issues/366)) ([8f02a50](https://github.com/dequelabs/cauldron/commit/8f02a508ac963edc8ff33e1ae580d2f6d55c53e4))
- new panel component, dark/light support for expansible-panel/code ([#344](https://github.com/dequelabs/cauldron/issues/344)) ([f18f47c](https://github.com/dequelabs/cauldron/commit/f18f47cfe26f5afc15fb6666c08f6b258a603b4f))

### Bug Fixes

- **select:** updates onChange prop to be optional ([#390](https://github.com/dequelabs/cauldron/issues/390)) ([c149173](https://github.com/dequelabs/cauldron/commit/c14917323b44e6d77353f6d67023f05af2617b46))
- **styles:** Adds expected dark/light theme focus rings ([#394](https://github.com/dequelabs/cauldron/issues/394)) ([2346423](https://github.com/dequelabs/cauldron/commit/234642335ce2098e72cb7313a101acb101aa8684))
- **styles:** prevent focus ring from causing layout shift on select focus ([#385](https://github.com/dequelabs/cauldron/issues/385)) ([6f2d09f](https://github.com/dequelabs/cauldron/commit/6f2d09f0083e3f51ea361d942797703863433dcf))
- Match types of OptionsMenuTriggerProps ([#393](https://github.com/dequelabs/cauldron/issues/393)) ([b5a4434](https://github.com/dequelabs/cauldron/commit/b5a4434215713748e058feeae50962cd7d4f8f2a))
- remove ids from menu icon ([#375](https://github.com/dequelabs/cauldron/issues/375)) ([cd719c2](https://github.com/dequelabs/cauldron/commit/cd719c2487484525a92d33c06542df102b510600))
- type issues of OptionsMenu ([#414](https://github.com/dequelabs/cauldron/issues/414)) ([7b517d0](https://github.com/dequelabs/cauldron/commit/7b517d0dbd1251eb16d333dbafa5143fd2f52277))
- **Icon:** Support intellisense for `type=` prop ([#373](https://github.com/dequelabs/cauldron/issues/373)) ([6f86a1b](https://github.com/dequelabs/cauldron/commit/6f86a1be508da73a1cad8fd94b5fd9581de11530)), closes [#281](https://github.com/dequelabs/cauldron/issues/281)
- **styles:** ensure that header-text-color-dark is not used by other components ([#360](https://github.com/dequelabs/cauldron/issues/360)) ([1066cf1](https://github.com/dequelabs/cauldron/commit/1066cf1215e289c9fae64408383d16d80e429e4f))
- **styles:** ensure that syntax highlighting has accessible color contrast ([#380](https://github.com/dequelabs/cauldron/issues/380)) ([7061a5e](https://github.com/dequelabs/cauldron/commit/7061a5e7200acd49a393215462a4767e7668c05e))
- **styles:** fix a11y color contrast issue with hljs-title in dark mode ([#383](https://github.com/dequelabs/cauldron/issues/383)) ([c598b99](https://github.com/dequelabs/cauldron/commit/c598b99994c7c204e5f7d8d0ecd4dbe3d7f0948d))
- **styles:** fix issue where toast link was appearing as white ([#364](https://github.com/dequelabs/cauldron/issues/364)) ([a379427](https://github.com/dequelabs/cauldron/commit/a379427c67375fd334f05c2068b7ffcded377d6c))
- **styles:** fix TopBar links styles applying to all anchor elements ([#362](https://github.com/dequelabs/cauldron/issues/362)) ([bc370c1](https://github.com/dequelabs/cauldron/commit/bc370c1f8a94bb5f940afdab76aca2bed05b060f))
- **styles:** set accessible color for css selectors in light mode for syntax highlighting ([#388](https://github.com/dequelabs/cauldron/issues/388)) ([47195db](https://github.com/dequelabs/cauldron/commit/47195db0f4afa417579cf4d61ff3e7e03f0af307))
- dark/light theme for sidebar, modal, code ([#345](https://github.com/dequelabs/cauldron/issues/345)) ([d1e71e0](https://github.com/dequelabs/cauldron/commit/d1e71e022a5f34f4dd5fda515a51033c733f7450))
- eliminate light specific vars for topbar ([#351](https://github.com/dequelabs/cauldron/issues/351)) ([4fab7c9](https://github.com/dequelabs/cauldron/commit/4fab7c98b21ebda6e4b49e55392f6cb8666928d4))
- more top bar and panel related styles for dark/light theme ([#357](https://github.com/dequelabs/cauldron/issues/357)) ([32ba415](https://github.com/dequelabs/cauldron/commit/32ba415dde1dae1f38c8e6cf762be41f250c2c1d))

* Move TabPanels outside Tabs ([#368](https://github.com/dequelabs/cauldron/issues/368)) ([83cf46e](https://github.com/dequelabs/cauldron/commit/83cf46e8a8d4615888462276b7e95ec24b21c699))

## [2.0.0](https://github.com/dequelabs/cauldron/compare/v1.0.0...v2.0.0) (2021-09-20)

### ⚠ BREAKING CHANGES

- This pr removes the light/dark variant options for IconButton and TopBar.

### Features

- Adds stepper (progress) component ([#301](https://github.com/dequelabs/cauldron/issues/301)) ([a980190](https://github.com/dequelabs/cauldron/commit/a9801907229337c137b1668019fcd15aa37e81fb))
- apply themes to Loader and LoaderOverlay ([#342](https://github.com/dequelabs/cauldron/issues/342)) ([52d4a1a](https://github.com/dequelabs/cauldron/commit/52d4a1aeef1a2e3172c1136114b818450a976887))
- Dark theme support for modals ([#329](https://github.com/dequelabs/cauldron/issues/329)) ([5aade53](https://github.com/dequelabs/cauldron/commit/5aade5339c562c7f029e35753a457688e73732fd)), closes [#325](https://github.com/dequelabs/cauldron/issues/325)
- support for dark theme buttons and links ([#321](https://github.com/dequelabs/cauldron/issues/321)) ([f787364](https://github.com/dequelabs/cauldron/commit/f78736437aae8277d90b04b564884da1cd0289b8))
- supports dark/light theme for topbar & icon buttons ([#326](https://github.com/dequelabs/cauldron/issues/326)) ([d331084](https://github.com/dequelabs/cauldron/commit/d33108416f12356d7cf97ccddf18a1c1a00045e7))
- **react:** add "info" variant for modal that uses an unstyled heading ([#298](https://github.com/dequelabs/cauldron/issues/298)) ([c83d642](https://github.com/dequelabs/cauldron/commit/c83d64288752da52e09e886f288f01e5c6e5bff0))

### Bug Fixes

- optional icon button props ([413ccbc](https://github.com/dequelabs/cauldron/commit/413ccbc675fd483a86efef5602705008e873765f))
- skip link text missing space ([0dcee61](https://github.com/dequelabs/cauldron/commit/0dcee61c9da3900128da0cee4c9b84dd4ada43e0))
- **IconButton:** include additional tooltip props for IconButton ([#311](https://github.com/dequelabs/cauldron/issues/311)) ([97cc094](https://github.com/dequelabs/cauldron/commit/97cc094fbf0e99c4c8ae9958fd5c7472492c26e9))
- make Info modal heading symmetrical ([#304](https://github.com/dequelabs/cauldron/issues/304)) ([84c28a0](https://github.com/dequelabs/cauldron/commit/84c28a068ef30eee7222c2de7c7996effc3b968c))
- make variant optional for Modal ([#305](https://github.com/dequelabs/cauldron/issues/305)) ([3ad6ac9](https://github.com/dequelabs/cauldron/commit/3ad6ac953a2f500dfe63d9592d962af80f5438f5))
- **performance:** do not render tooltip when an icon button is disabled ([#303](https://github.com/dequelabs/cauldron/issues/303)) ([d3c0fb4](https://github.com/dequelabs/cauldron/commit/d3c0fb49fecd44e7526a052520abd52e7ba607ba))

## [1.0.0](https://github.com/dequelabs/cauldron/compare/v0.2.6...v1.0.0) (2021-07-28)

### ⚠ BREAKING CHANGES

- **react:** Loader component now set role, aria-valuetext, aria-busy, aria-valuemin, and aria-valuemax instead of making a generic role (div) have an aria-label
- **Select:** selects now have parity with <TextField /> s in that they always render an .Error div. This causes a slight layout difference with more space below each <Select />. The text "Required" will now show up with any <Select /> who is passed a true required prop.

### Features

- **react:** Sets progressbar attributes on Loader ([#289](https://github.com/dequelabs/cauldron/issues/289)) ([f865166](https://github.com/dequelabs/cauldron/commit/f8651666a321fa02a418152e97ad908cd429f3e4)), closes [#53](https://github.com/dequelabs/cauldron/issues/53)
- **Select:** Adds support for required/error ([#296](https://github.com/dequelabs/cauldron/issues/296)) ([4b0dfec](https://github.com/dequelabs/cauldron/commit/4b0dfecfa295a550e27ced833e97dabf7ea9eb1c)), closes [#89](https://github.com/dequelabs/cauldron/issues/89)
- **Toast:** Adds support for error type ([#297](https://github.com/dequelabs/cauldron/issues/297)) ([10d3089](https://github.com/dequelabs/cauldron/commit/10d308976042cc48100ca7e7d4994cba59801583)), closes [#106](https://github.com/dequelabs/cauldron/issues/106)
- add download icon ([77f186d](https://github.com/dequelabs/cauldron/commit/77f186dbc6c24fd13071e5b40cfd0f2964bbc97d))

### Bug Fixes

- **react:** remove unsupported props for alert component ([#180](https://github.com/dequelabs/cauldron/issues/180)) ([f5bf264](https://github.com/dequelabs/cauldron/commit/f5bf264dc33bf62fa59f2ceae6ac0106ce161677))

### [0.2.6](https://github.com/dequelabs/cauldron/compare/v0.2.5...v0.2.6) (2021-07-23)

### Features

- style updates to TextFields (and better docs) ([#290](https://github.com/dequelabs/cauldron/issues/290)) ([b2de8e0](https://github.com/dequelabs/cauldron/commit/b2de8e0dc34236e9ca701bd98d565b15ffa04d0e)), closes [#102](https://github.com/dequelabs/cauldron/issues/102) [#87](https://github.com/dequelabs/cauldron/issues/87) [#175](https://github.com/dequelabs/cauldron/issues/175)
- **react:** add TooltipTabstop component ([#284](https://github.com/dequelabs/cauldron/issues/284)) ([183af54](https://github.com/dequelabs/cauldron/commit/183af54415c452e7c9412933485c138df5b93b7f))
- **react:** Adds theme provider ([#292](https://github.com/dequelabs/cauldron/issues/292)) ([d34ee25](https://github.com/dequelabs/cauldron/commit/d34ee2518d52336b3c548c497b9253da689e4869)), closes [#283](https://github.com/dequelabs/cauldron/issues/283)
- **styles:** Adds full color palette ([#265](https://github.com/dequelabs/cauldron/issues/265)) ([f1f02ff](https://github.com/dequelabs/cauldron/commit/f1f02ff765224af74e0c9c4f630334e81480ec69))

### Bug Fixes

- **react:** use background color instead of scrim for proper scrolling with dialogs ([#293](https://github.com/dequelabs/cauldron/issues/293)) ([471280a](https://github.com/dequelabs/cauldron/commit/471280adb0235a2f4e7ddda7aaeee6c3182a4576))

### [0.2.5](https://github.com/dequelabs/cauldron/compare/v0.2.0...v0.2.5) (2021-06-28)

### Features

- **components:** Apply light/dark theme to TopBar ([#279](https://github.com/dequelabs/cauldron/issues/279)) ([e753f30](https://github.com/dequelabs/cauldron/commit/e753f30bf0a22065292da7832c0bdb625c73680d))
- **icons:** Adds highlight icon ([#269](https://github.com/dequelabs/cauldron/issues/269)) ([8a2e2ff](https://github.com/dequelabs/cauldron/commit/8a2e2ffdbb3fc65522cec8b4d77908814b6b09df))
- add disabled styles to IconButtons ([#184](https://github.com/dequelabs/cauldron/issues/184)) ([4fef23f](https://github.com/dequelabs/cauldron/commit/4fef23f76efa410cc0319664a1bbaf70a5571195))
- adds 'add-user' icon ([#263](https://github.com/dequelabs/cauldron/issues/263)) ([051de48](https://github.com/dequelabs/cauldron/commit/051de4848237b548293255f69a141b5daecbe6ec))
- adds 'check-shield' icon ([#262](https://github.com/dequelabs/cauldron/issues/262)) ([fc8727d](https://github.com/dequelabs/cauldron/commit/fc8727d828593bbed428254f6bd8e6f2f8d15c83))
- Adds DescriptionList components ([#258](https://github.com/dequelabs/cauldron/issues/258)) ([ab5bf6c](https://github.com/dequelabs/cauldron/commit/ab5bf6c4ef58b2c0b2a8e2e0b1f431bf1bc2ee9a))
- Adds simple table ([#255](https://github.com/dequelabs/cauldron/issues/255)) ([02b4f1b](https://github.com/dequelabs/cauldron/commit/02b4f1b0c600d71bb106af2c46667660b92a1b29))
- **icons:** Add a share icon ([#249](https://github.com/dequelabs/cauldron/issues/249)) ([5af005d](https://github.com/dequelabs/cauldron/commit/5af005dda138c374475c2c47c68c90d529d05620))
- **react:** Support YAML highlighint in Code component ([#247](https://github.com/dequelabs/cauldron/issues/247)) ([d71003d](https://github.com/dequelabs/cauldron/commit/d71003d23267eae8081196672bfa7f4d29d9feb3))

### Bug Fixes

- **react:** Makes "value" optional in RadioGroup ([#268](https://github.com/dequelabs/cauldron/issues/268)) ([62fed42](https://github.com/dequelabs/cauldron/commit/62fed4293ac6093fa17db6a41cbc2e5f96985cb1))
- pass classnames from menubar to rendered ul ([#241](https://github.com/dequelabs/cauldron/issues/241)) ([cffd938](https://github.com/dequelabs/cauldron/commit/cffd9389450465827ad6622d99de0e75ec61ed10))

### [0.2.4](https://github.com/dequelabs/cauldron/compare/v0.2.3...v0.2.4) (2021-06-10)

### Features

- **icons:** Adds highlight icon ([#269](https://github.com/dequelabs/cauldron/issues/269)) ([8a2e2ff](https://github.com/dequelabs/cauldron/commit/8a2e2ffdbb3fc65522cec8b4d77908814b6b09df))

### Bug Fixes

- **react:** Makes "value" optional in RadioGroup ([#268](https://github.com/dequelabs/cauldron/issues/268)) ([62fed42](https://github.com/dequelabs/cauldron/commit/62fed4293ac6093fa17db6a41cbc2e5f96985cb1))

### [0.2.3](https://github.com/dequelabs/cauldron/compare/v0.2.2...v0.2.3) (2021-06-02)

### Features

- adds 'add-user' icon ([#263](https://github.com/dequelabs/cauldron/issues/263)) ([051de48](https://github.com/dequelabs/cauldron/commit/051de4848237b548293255f69a141b5daecbe6ec))
- adds 'check-shield' icon ([#262](https://github.com/dequelabs/cauldron/issues/262)) ([fc8727d](https://github.com/dequelabs/cauldron/commit/fc8727d828593bbed428254f6bd8e6f2f8d15c83))

### [0.2.2](https://github.com/dequelabs/cauldron/compare/v0.2.0...v0.2.2) (2021-06-01)

### Features

- add disabled styles to IconButtons ([#184](https://github.com/dequelabs/cauldron/issues/184)) ([4fef23f](https://github.com/dequelabs/cauldron/commit/4fef23f76efa410cc0319664a1bbaf70a5571195))
- Adds DescriptionList components ([#258](https://github.com/dequelabs/cauldron/issues/258)) ([ab5bf6c](https://github.com/dequelabs/cauldron/commit/ab5bf6c4ef58b2c0b2a8e2e0b1f431bf1bc2ee9a))
- Adds simple table ([#255](https://github.com/dequelabs/cauldron/issues/255)) ([02b4f1b](https://github.com/dequelabs/cauldron/commit/02b4f1b0c600d71bb106af2c46667660b92a1b29))
- **icons:** Add a share icon ([#249](https://github.com/dequelabs/cauldron/issues/249)) ([5af005d](https://github.com/dequelabs/cauldron/commit/5af005dda138c374475c2c47c68c90d529d05620))
- **react:** Support YAML highlighint in Code component ([#247](https://github.com/dequelabs/cauldron/issues/247)) ([d71003d](https://github.com/dequelabs/cauldron/commit/d71003d23267eae8081196672bfa7f4d29d9feb3))

### Bug Fixes

- pass classnames from menubar to rendered ul ([#241](https://github.com/dequelabs/cauldron/issues/241)) ([cffd938](https://github.com/dequelabs/cauldron/commit/cffd9389450465827ad6622d99de0e75ec61ed10))

### [0.2.1](https://github.com/dequelabs/cauldron/compare/v0.2.0...v0.2.1) (2021-05-17)

### Features

- **icons:** Add a share icon ([#249](https://github.com/dequelabs/cauldron/issues/249)) ([5af005d](https://github.com/dequelabs/cauldron/commit/5af005dda138c374475c2c47c68c90d529d05620))
- **react:** Support YAML highlighint in Code component ([#247](https://github.com/dequelabs/cauldron/issues/247)) ([d71003d](https://github.com/dequelabs/cauldron/commit/d71003d23267eae8081196672bfa7f4d29d9feb3))

### Bug Fixes

- pass classnames from menubar to rendered ul ([#241](https://github.com/dequelabs/cauldron/issues/241)) ([cffd938](https://github.com/dequelabs/cauldron/commit/cffd9389450465827ad6622d99de0e75ec61ed10))

## 0.2.0 (2021-05-03)

### Features

- **react:** allows select component to be controlled ([#234](https://github.com/dequelabs/cauldron/pull/232)) ([3e7de22](https://github.com/dequelabs/cauldron/commit/3e7de22e8dda98ac36978570103dcc840e888c8e))
- **react:** Allow RadioGroup component to be 'controlled' ([#232](https://github.com/dequelabs/cauldron/pull/232)) ([baf02d9](https://github.com/dequelabs/cauldron/commit/baf02d9a3b877e27a92d8f17aa41838728a78534))

### [0.1.2](https://github.com/dequelabs/cauldron/compare/v0.1.1...v0.1.2) (2021-04-26)

### Features

- **react:** implement icon button variants ([#181](https://github.com/dequelabs/cauldron/issues/181)) ([20ca9b2](https://github.com/dequelabs/cauldron/commit/20ca9b2add710024dc7b25a3acde58e50d6d50cf))

### Bug Fixes

- **react:** use offscreen container instead of aria-label for icon elements ([#228](https://github.com/dequelabs/cauldron/issues/228)) ([07d748d](https://github.com/dequelabs/cauldron/commit/07d748d895bc805dd958dcdff35d5ce0a74e27cf))

### [0.1.1](https://github.com/dequelabs/cauldron/compare/v0.1.0...v0.1.1) (2021-03-31)

# [0.1.0](https://github.com/dequelabs/cauldron/compare/v0.0.0...v0.1.0) (2021-03-30)

### Bug Fixes

- **react:** allows radio's icon to be appear checked (icon) ([#207](https://github.com/dequelabs/cauldron/issues/207)) ([e2a2f8a](https://github.com/dequelabs/cauldron/commit/e2a2f8a2757c3c2f5165c4ce42d0717d3d6e581a))
- **react:** prevent memory leaks in Icon component ([#198](https://github.com/dequelabs/cauldron/issues/198)) ([f3e253e](https://github.com/dequelabs/cauldron/commit/f3e253ee9d6766e86bc956ac81cd15a8abcd8e5c))
- **styles:** Adds sufficient focus indication to options menu items ([#192](https://github.com/dequelabs/cauldron/issues/192)) ([927049f](https://github.com/dequelabs/cauldron/commit/927049f00580e575813d4c994497c89609b4557b))
- **styles:** ensures sufficient focus indication for erroneous text fields ([#191](https://github.com/dequelabs/cauldron/issues/191)) ([a086790](https://github.com/dequelabs/cauldron/commit/a086790d74dd4a0f66ae02b403509e664b220c6d))
- make icons inside IconButtons flex to fit button container ([#154](https://github.com/dequelabs/cauldron/issues/154)) ([940300f](https://github.com/dequelabs/cauldron/commit/940300f99371c09633ec69a860d2745b74f81721))
- remove pointer events from iconbutton icon ([#170](https://github.com/dequelabs/cauldron/issues/170)) ([e71bf29](https://github.com/dequelabs/cauldron/commit/e71bf29e2a43171eeda786578fce957621eac409))
- use before pseudo element for button indicators ([#164](https://github.com/dequelabs/cauldron/issues/164)) ([456cc89](https://github.com/dequelabs/cauldron/commit/456cc89ccf722553e90691d9275470bf1f98fbea))
- use Pattern Library lock icon ([#174](https://github.com/dequelabs/cauldron/issues/174)) ([012b783](https://github.com/dequelabs/cauldron/commit/012b78321648662b4a0dfe85f85fd458918511a4))
- **docs:** set 300px width wrapper around textfields ([#130](https://github.com/dequelabs/cauldron/issues/130)) ([5222427](https://github.com/dequelabs/cauldron/commit/5222427ff7bd88d2e91ecae304937a52bfb68995))
- **docs:** support redirects for SPA router ([#49](https://github.com/dequelabs/cauldron/issues/49)) ([699bd26](https://github.com/dequelabs/cauldron/commit/699bd2656f5656e60ad4240224e1ffb57fb0c588))
- **icons:** use the updated save icon ([#155](https://github.com/dequelabs/cauldron/issues/155)) ([750dae3](https://github.com/dequelabs/cauldron/commit/750dae3ef57d5ddad49734f584168c3f846bb6de))
- **react:** add lock icon ([#92](https://github.com/dequelabs/cauldron/issues/92)) ([b3be508](https://github.com/dequelabs/cauldron/commit/b3be5086523f16e4a798fb348b702681b17be30a))
- **react:** Adds aria-haspopup to options menu trigger ([#149](https://github.com/dequelabs/cauldron/issues/149)) ([5788ab5](https://github.com/dequelabs/cauldron/commit/5788ab52ca322c6085de2901a77629c045c08b8c)), closes [#55](https://github.com/dequelabs/cauldron/issues/55) [#support-table-4](https://github.com/dequelabs/cauldron/issues/support-table-4)
- **react:** allow save icon to inherit color ([#159](https://github.com/dequelabs/cauldron/issues/159)) ([5e6bbd3](https://github.com/dequelabs/cauldron/commit/5e6bbd384f221ebe12a4db38a0e88df08f220e13))
- **react:** always calculate new tooltip position on show ([#123](https://github.com/dequelabs/cauldron/issues/123)) ([5636bf9](https://github.com/dequelabs/cauldron/commit/5636bf9ecbce4d53b509f2b94e43e1178e4072e7))
- **react:** directly import Light syntax highlighter to avoid side effects and limit the number of languages bundled ([#127](https://github.com/dequelabs/cauldron/issues/127)) ([7af84f8](https://github.com/dequelabs/cauldron/commit/7af84f8116a30b5e507e35e6c43274195c47c652))
- **react:** fix button styles according to the style guide ([#119](https://github.com/dequelabs/cauldron/issues/119)) ([271c086](https://github.com/dequelabs/cauldron/commit/271c0864f49201a2a6df9d5ef7188f699ab0e585))
- **react:** fix dialog not being initialized correctly ([#94](https://github.com/dequelabs/cauldron/issues/94)) ([f6c22a3](https://github.com/dequelabs/cauldron/commit/f6c22a3259f9115f8841281f4dec0eead4b42b54))
- **react:** fix exchange icon fill color ([#69](https://github.com/dequelabs/cauldron/issues/69)) ([8b030b0](https://github.com/dequelabs/cauldron/commit/8b030b000ca740193b30d10e9f4a4c3956aa27a2))
- **react:** Make Dialog's `onClose` optional ([#168](https://github.com/dequelabs/cauldron/issues/168)) ([dfa1818](https://github.com/dequelabs/cauldron/commit/dfa181802d4aa0a3787762ec7038e8b80128c1b4)), closes [#105](https://github.com/dequelabs/cauldron/issues/105)
- **react:** make name, value optional for Checkbox and RadioGroup ([#118](https://github.com/dequelabs/cauldron/issues/118)) ([72e97f9](https://github.com/dequelabs/cauldron/commit/72e97f9312e75a0b75a90e7539bddd37d9b4ab13))
- **react:** make tooltips have consistent line heights ([#120](https://github.com/dequelabs/cauldron/issues/120)) ([09837d1](https://github.com/dequelabs/cauldron/commit/09837d1fa4a795ffff10d3bb1793753ac8b1dc17))
- **react:** makes dialogRef an optional prop for Dialog ([#100](https://github.com/dequelabs/cauldron/issues/100)) ([b19190b](https://github.com/dequelabs/cauldron/commit/b19190b241476dbf6276d3032c5ed301b5f6f21c))
- **react:** move next/prev pointout buttons to after content to allow for a more natural tab order ([#169](https://github.com/dequelabs/cauldron/issues/169)) ([af851bd](https://github.com/dequelabs/cauldron/commit/af851bde8ee5d90d1c4623c5bcbcdba2a4e82565))
- **react:** prevent onDismiss being passed as an attribute value on the toast element ([#145](https://github.com/dequelabs/cauldron/issues/145)) ([293a24c](https://github.com/dequelabs/cauldron/commit/293a24cb887c50be41d981aa5e0f91a28c7e2838))
- **SkipLink:** pass props through to nav dom node ([#96](https://github.com/dequelabs/cauldron/issues/96)) ([989442b](https://github.com/dequelabs/cauldron/commit/989442ba7fcb16850facef6530098ba99c69582b))
- **styles:** Adds pointer cursor to Button with variant link ([#131](https://github.com/dequelabs/cauldron/issues/131)) ([85c52fb](https://github.com/dequelabs/cauldron/commit/85c52fb21c34b64cd6e667b6fcc673791809944a))
- **styles:** align radio labels properly ([369ec6b](https://github.com/dequelabs/cauldron/commit/369ec6be3d9adb2f64c87efef7419959de6dc721))
- **styles:** ensure that dialogs are anchored to the top of its relative container ([#93](https://github.com/dequelabs/cauldron/issues/93)) ([9190b1a](https://github.com/dequelabs/cauldron/commit/9190b1a85e110972fee3eb930787be0f635efa6d))
- **styles:** make heading take up full modal header height ([#73](https://github.com/dequelabs/cauldron/issues/73)) ([8102e11](https://github.com/dequelabs/cauldron/commit/8102e11ea80df03056ac1109585f24aed6360016))
- **styles:** remove height/width styles from Icon ([#172](https://github.com/dequelabs/cauldron/issues/172)) ([006fcbf](https://github.com/dequelabs/cauldron/commit/006fcbf2191909a11e060cabd6956ec57069cbcc))
- **styles:** remove topbar shadow ([#27](https://github.com/dequelabs/cauldron/issues/27)) ([33bc4ed](https://github.com/dequelabs/cauldron/commit/33bc4eda2fc7c1cad6e0c8548e5821ff1c56ef49))
- **styles:** set correct height on thin buttons ([#66](https://github.com/dequelabs/cauldron/issues/66)) ([41b179d](https://github.com/dequelabs/cauldron/commit/41b179de723b8780325f57be30ba88327b4b445e))
- **styles:** set valid color for border of loader overlay ([#124](https://github.com/dequelabs/cauldron/issues/124)) ([2c36e67](https://github.com/dequelabs/cauldron/commit/2c36e6756e8b58daac174e9df1174228ac8582e2))
- **styles:** tweak checkbox/radio margins ([ecdbe33](https://github.com/dequelabs/cauldron/commit/ecdbe33425cc1227ac4f95255eb7113c1c747589))
- **styles:** Updates font-size of text field to `--text-size-small` ([#133](https://github.com/dequelabs/cauldron/issues/133)) ([9920af4](https://github.com/dequelabs/cauldron/commit/9920af44b98ab08f0ce685ea5fa7e83c663db9b6))
- **styles:** Updates textfield labels/margins ([9064f27](https://github.com/dequelabs/cauldron/commit/9064f276c195e1be2296a5260c42c548e75a7aeb))
- **styles:** use inline-grid for buttons to fix layout issues ([#165](https://github.com/dequelabs/cauldron/issues/165)) ([1c7a72b](https://github.com/dequelabs/cauldron/commit/1c7a72b32179be6d0a2e55808db21f9bb457d939))
- **styles:** use the same outline color for IconButton as the background ([#173](https://github.com/dequelabs/cauldron/issues/173)) ([b3cbe4b](https://github.com/dequelabs/cauldron/commit/b3cbe4b523388447fbb9b75e59c09bda548f4397))
- add missing icons hamburger, list ([#70](https://github.com/dequelabs/cauldron/issues/70)) ([92f6e61](https://github.com/dequelabs/cauldron/commit/92f6e61e9f7e9d3bf4d9b5b805b8237fa1ea7d97))
- align links to baseline ([#56](https://github.com/dequelabs/cauldron/issues/56)) ([6092f2c](https://github.com/dequelabs/cauldron/commit/6092f2ca9e01e8ae876bb2c6c04cf57074bfd385))
- export select types ([#45](https://github.com/dequelabs/cauldron/issues/45)) ([8d00708](https://github.com/dequelabs/cauldron/commit/8d00708ab37ab61e1be0311f175d1c5e49e589ef))
- link to new repo in demo app ([#78](https://github.com/dequelabs/cauldron/issues/78)) ([736abbf](https://github.com/dequelabs/cauldron/commit/736abbf0f919844edd1251224f3e6b725f6aa97f))
- make trigger optional prop for OptionsMenu ([#122](https://github.com/dequelabs/cauldron/issues/122)) ([e548330](https://github.com/dequelabs/cauldron/commit/e548330001cd17ae1cf07a535311ab84423498aa))
- update checkboxes and radio states to match new iconography ([#68](https://github.com/dequelabs/cauldron/issues/68)) ([e2d2268](https://github.com/dequelabs/cauldron/commit/e2d226886e4f41e8682ed68973fe8cbe06cc1a4b))
- update field inputs and text areas for new design ([#85](https://github.com/dequelabs/cauldron/issues/85)) ([85aa89e](https://github.com/dequelabs/cauldron/commit/85aa89eb0ed9f023b139cd5bd23ca868e27ad286))
- use flexbox for modal layouts and include default spacing in the content ([#83](https://github.com/dequelabs/cauldron/issues/83)) ([505a660](https://github.com/dequelabs/cauldron/commit/505a6606b5d8d5b3e8df0d6e45b2f3b50169388d))
- **styles:** use psuedo element for topbar active border state ([#41](https://github.com/dequelabs/cauldron/issues/41)) ([1b2eaee](https://github.com/dequelabs/cauldron/commit/1b2eaeeb83a8c12781920be89dbf475a9f62b9f5))
- **tooltip:** prevent word breaks on tooltip content ([#44](https://github.com/dequelabs/cauldron/issues/44)) ([4770259](https://github.com/dequelabs/cauldron/commit/4770259ada054a65d76ee0353f4f3f36b9049ed4))

### Features

- adds triangle icon ([#206](https://github.com/dequelabs/cauldron/issues/206)) ([12576ee](https://github.com/dequelabs/cauldron/commit/12576ee0b5f8bbbfd30be6ff7943773f2eb854cc))
- **icon-button:** exposes ref prop ([#199](https://github.com/dequelabs/cauldron/issues/199)) ([15ccc98](https://github.com/dequelabs/cauldron/commit/15ccc98b0c1d60b848290b3313b108dabac6383b))
- add arrows-alt icon to icon component ([#151](https://github.com/dequelabs/cauldron/issues/151)) ([5a27561](https://github.com/dequelabs/cauldron/commit/5a275610055d4dab4298958173b5d46ffc2a6b02))
- add check and solid check icons ([#160](https://github.com/dequelabs/cauldron/issues/160)) ([7eddb4d](https://github.com/dequelabs/cauldron/commit/7eddb4d570ca044bd1a6e8b97e0f209a615a7234))
- add filter icon to icon package ([#197](https://github.com/dequelabs/cauldron/issues/197)) ([95a0593](https://github.com/dequelabs/cauldron/commit/95a0593b9fdacf2d5f6d140443209464c84f17ac))
- add forwardRef to icon component ([#152](https://github.com/dequelabs/cauldron/issues/152)) ([f921c3e](https://github.com/dequelabs/cauldron/commit/f921c3e0707bd771677c85d582676bbf666313db))
- add new releases icon ([#187](https://github.com/dequelabs/cauldron/issues/187)) ([75708c3](https://github.com/dequelabs/cauldron/commit/75708c34505976e2b2467b86e24a536cfc722bd8))
- add upload icon ([#179](https://github.com/dequelabs/cauldron/issues/179)) ([9e0b385](https://github.com/dequelabs/cauldron/commit/9e0b3851941da119b34e61c77cf36116b55aafa5))
- Adds big Tooltip component ([#134](https://github.com/dequelabs/cauldron/issues/134)) ([6570dc6](https://github.com/dequelabs/cauldron/commit/6570dc6cdd7e7be8891690702edb28112c0eab55))
- Adds LoaderOverlay component ([#117](https://github.com/dequelabs/cauldron/issues/117)) ([14b6178](https://github.com/dequelabs/cauldron/commit/14b617851a192e624146bf64b5f29aa5e8a68b26))
- Adds tag component ([#193](https://github.com/dequelabs/cauldron/issues/193)) ([ee9d1d5](https://github.com/dequelabs/cauldron/commit/ee9d1d596355deeea9580eb40def0c0d9dfb8039))
- allow pointouts to specify their positioning in alignment with their target element ([#185](https://github.com/dequelabs/cauldron/issues/185)) ([3822407](https://github.com/dequelabs/cauldron/commit/3822407f0ea4f2c3c23487689e329dd994374017))
- Allow tooltip to continue displaying when hovered ([#188](https://github.com/dequelabs/cauldron/issues/188)) ([744ba98](https://github.com/dequelabs/cauldron/commit/744ba9887e3926491d68d2078a7f53170eb24f9e))
- **button:** handle style icons as children inside of buttons ([#142](https://github.com/dequelabs/cauldron/issues/142)) ([20c3012](https://github.com/dequelabs/cauldron/commit/20c30126aacc069c785a6021f431c5138291056d))
- **Checkbox:** support errors ([#128](https://github.com/dequelabs/cauldron/issues/128)) ([b079ed3](https://github.com/dequelabs/cauldron/commit/b079ed3038e1eda5ad51d1c8200550963d2743c7))
- **code:** Add syntax highlighting as css (instead of inline styles in js) and explicitly import specific languages ([#75](https://github.com/dequelabs/cauldron/issues/75)) ([2dd315b](https://github.com/dequelabs/cauldron/commit/2dd315b666863bec74699f2cf4611613812105f5))
- **react:** add grid and sort icons, update run-again icon ([#112](https://github.com/dequelabs/cauldron/issues/112)) ([e54e972](https://github.com/dequelabs/cauldron/commit/e54e9720264e4b637d0b521dfb7f58ae2d126dde))
- **react:** add icon-buttons ([#116](https://github.com/dequelabs/cauldron/issues/116)) ([368103f](https://github.com/dequelabs/cauldron/commit/368103ff311a2daf3fe8fc50e21433fae7dc1ac9))
- **react:** add new icon ([#158](https://github.com/dequelabs/cauldron/issues/158)) ([76bc995](https://github.com/dequelabs/cauldron/commit/76bc9957916e4f78c967531b41ec55c53803249f))
- **react:** add pencil, arrow-circle, and save icons ([#97](https://github.com/dequelabs/cauldron/issues/97)) ([c3f2515](https://github.com/dequelabs/cauldron/commit/c3f2515a419ab2550650bf18cdce522c0803a88d))
- **react:** Adds tag icon ([b28457c](https://github.com/dequelabs/cauldron/commit/b28457cffdd5ecff3a1b4328734a660f33ad9ef3))
- **react:** allow props to be passed to next and previous buttons in pointout ([#166](https://github.com/dequelabs/cauldron/issues/166)) ([aacbef1](https://github.com/dequelabs/cauldron/commit/aacbef1333f8cd6d1377c2c90c46b2b126b307de))
- **react:** allow toast auto-focus to be disabled ([#143](https://github.com/dequelabs/cauldron/issues/143)) ([bb6efa4](https://github.com/dequelabs/cauldron/commit/bb6efa434c1ffc0b224709adfce4b7666908d932))
- **react:** fire custom show/hide event when tooltip is shown/hidden ([#161](https://github.com/dequelabs/cauldron/issues/161)) ([2cf6acd](https://github.com/dequelabs/cauldron/commit/2cf6acdad3e1ed288b846ca45c1b90f626a3977d))
- **react:** implement new tooltips, replacing rc-tooltip ([#115](https://github.com/dequelabs/cauldron/issues/115)) ([39c7aa2](https://github.com/dequelabs/cauldron/commit/39c7aa2c8678c8b6dd3353e706e6805a5bd36e50))
- **react:** update pointout to reflect updated designs ([#156](https://github.com/dequelabs/cauldron/issues/156)) ([8410d8d](https://github.com/dequelabs/cauldron/commit/8410d8de44cedf5e28cfdfacb379f53a430d2e1e))
- add icons ([#58](https://github.com/dequelabs/cauldron/issues/58)) ([159b747](https://github.com/dequelabs/cauldron/commit/159b7479720110db762dcff1396b22a5ba671e7e))
- implement new versions of modals and alerts ([#88](https://github.com/dequelabs/cauldron/issues/88)) ([dbc3431](https://github.com/dequelabs/cauldron/commit/dbc34312d5b9d7e36b7f5f21590c27d4be0b7f5c))
- semantic select ([#36](https://github.com/dequelabs/cauldron/issues/36)) ([4e80281](https://github.com/dequelabs/cauldron/commit/4e802816ee218e7a5198e88837af44b89867219e)), closes [#333](https://github.com/dequelabs/cauldron/issues/333)
- separate menubar from topbar ([#39](https://github.com/dequelabs/cauldron/issues/39)) ([38eebc6](https://github.com/dequelabs/cauldron/commit/38eebc6e6da8370373bf2df6ad0f7ba9995c7ea8))
- support adding className to alert/modal content/footer ([#101](https://github.com/dequelabs/cauldron/issues/101)) ([3eedbb9](https://github.com/dequelabs/cauldron/commit/3eedbb90445bc57885b1cf2c38a1a32248391187))
- support any node type in toast component ([#125](https://github.com/dequelabs/cauldron/issues/125)) ([7475af4](https://github.com/dequelabs/cauldron/commit/7475af40549a86c14f552939e03624783afc22ab))
- Update toast icons/styles and adds type 'info' ([#95](https://github.com/dequelabs/cauldron/issues/95)) ([e11dfa6](https://github.com/dequelabs/cauldron/commit/e11dfa6b2c5621660e2be2b116d242b7a7dd7951))
- **styles:** redesigned buttons ([#86](https://github.com/dequelabs/cauldron/issues/86)) ([7e05de1](https://github.com/dequelabs/cauldron/commit/7e05de19d40eca4e289c2746575e90a4b1ad236d))
- **styles:** set default heading text color ([#91](https://github.com/dequelabs/cauldron/issues/91)) ([d9e080a](https://github.com/dequelabs/cauldron/commit/d9e080a17dc1198789e2308c57b610b0e83d3b2b))
- thin button ([#48](https://github.com/dequelabs/cauldron/issues/48)) ([60bc2c7](https://github.com/dequelabs/cauldron/commit/60bc2c7d6afb68bfe0df1603c3f9131e7da53a6b))

### BREAKING CHANGES

- children are no longer rendered within a direct-child span element
- **react:** The api for for implementing a tooltip has changed.

Instead of `<Tooltip><button /><Tooltip>`, the tooltip takes a target ref or html element.

- removes autoHide prop because it violates WCAG 2.2.1 - Timing Adjustable
- topbar no longer renders role=menubar. New component <MenuBar /> must now be used if menubar is desired

# [0.0.0](https://github.com/dequelabs/cauldron/compare/f8337ed16ab5fd19b753aefe63298d92a190c06a...v0.0.0) (2020-05-11)

### Features

- new TopBar and SideBar ([#21](https://github.com/dequelabs/cauldron/issues/21)) ([f8337ed](https://github.com/dequelabs/cauldron/commit/f8337ed16ab5fd19b753aefe63298d92a190c06a))
