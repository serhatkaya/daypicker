# DayPicker

![DayPicker swipe and date selection](https://raw.githubusercontent.com/serhatkaya/daypicker/main/image/readme/daypicker.gif)

Install the wrapper for your app. Each wrapper includes the matching core dependency and registers the element automatically.

- [React](https://github.com/serhatkaya/daypicker/tree/main/packages/react-lib) · `npm install @serhatkaya/daypicker-react`
- [Vue 3](https://github.com/serhatkaya/daypicker/tree/main/packages/vue-lib) · `npm install @serhatkaya/daypicker-vue`
- [Angular](https://github.com/serhatkaya/daypicker/tree/main/packages/angular) · `npm install @serhatkaya/daypicker-angular`

## Plain JavaScript with a bundler

Run `npm install @serhatkaya/daypicker-core` and import the element once in your browser entry point.

```js
import '@serhatkaya/daypicker-core/sk-daypicker';

const picker = document.createElement('sk-daypicker');
picker.addEventListener('selected', event => console.log(event.detail));
document.body.append(picker);
```

The picker shows the current month by default. For a custom range, set `mode` to `DPMode.CUSTOM` and pass `customDate` with JavaScript Date values for `start` and `end`. The range includes both dates. When using `config`, replace the object to apply changes. It takes precedence over individual options.

## Local development

Use Node.js 26 and npm from the repository root. Run `npm ci` and `npm run build:all` to build core, generate the wrappers, and build all four demos. Run `npm test` with Chrome installed (set `CHROME_PATH` for a custom location). Run `npm run demos` to create a standalone gallery at `dist/DayPicker.html`. Open it in your browser to try all four integrations offline. Start an individual framework demo with `npm run dev -w react-app`, `npm run dev -w vue-app`, or `npm start -w angular -- angular-demo`.

Run `npm run pack:all` after building to prepare the four npm archives in `release/`. Maintainers can run `npm run release:npm` after signing in. This publishes core first, then the wrappers, and checks each archive against the registry.

## Properties

| Property            | Attribute             | Description                                                            | Type                                    | Default     |
| ------------------- | --------------------- | ---------------------------------------------------------------------- | --------------------------------------- | ----------- |
| `config`            | --                    | Configuration options for the day picker component.                    | `DPOptions`                             | `undefined` |
| `customDate`        | --                    | Custom date range for the day picker component.                        | `DPCustomDate`                          | `undefined` |
| `customTemplate`    | --                    | Fires when a custom template function is provided for rendering days.  | `(day: DPDay) => string`                | `undefined` |
| `language`          | `language`            |                                                                        | `string`                                | `undefined` |
| `mode`              | `mode`                | Enumeration representing different modes for the day picker component. | `DPMode.CURRENT_MONTH \| DPMode.CUSTOM` | `undefined` |
| `quickSwipeEnabled` | `quick-swipe-enabled` | Whether quick swipe navigation is enabled.                             | `boolean`                               | `undefined` |
| `spaceBetween`      | `space-between`       | Space between slides in the swiper component.                          | `number`                                | `undefined` |
| `startFromToday`    | `start-from-today`    | Whether to start displaying days from today.                           | `boolean`                               | `undefined` |
| `useDefaults`       | `use-defaults`        | Whether to use default options for the day picker component.           | `boolean`                               | `undefined` |

## Events

| Event      | Description                              | Type                 |
| ---------- | ---------------------------------------- | -------------------- |
| `init`     | Fires when the component is initialized. | `CustomEvent<any>`   |
| `next`     | Fires when the next day is set.          | `CustomEvent<DPDay>` |
| `selected` | Fires when a day is selected.            | `CustomEvent<DPDay>` |

---

_Built with [StencilJS](https://stenciljs.com/)_
