# oxc-angular-lib-dts-reproduction

Minimal reproduction for: **missing Angular ivy `ɵcmp` declarations in `.d.ts` when building a library with tsdown + `@oxc-angular/vite`**

## Setup

```sh
npm install
npm run build
```

## The problem

After building, inspect `dist/index.js` vs `dist/index.d.ts`:

### `dist/index.js` ✅ — correct, `ɵcmp` is present

```js
static {
  this.ɵcmp = i0.ɵɵdefineComponent({ ... })
}
```

### `dist/index.d.ts` ❌ — missing `ɵcmp`

```ts
declare class HelloWorldComponent {
  readonly name: InputSignal<string>;
  readonly greet: OutputEmitterRef<string>;
  // no ɵcmp → Angular's type checker doesn't know this is a component
}
```

## The consumer error

When another Angular app installs this package and tries to use `HelloWorldComponent`:

```ts
@Component({
  imports: [HelloWorldComponent], // ❌ error TS-992012
  // "Component imports must be standalone components, directives, pipes, or NgModules"
})
export class AppComponent {}
```

## Expected

`dist/index.d.ts` should contain an Angular ivy declaration, as emitted by `ngtsc` / `ng-packagr`:

```ts
declare class HelloWorldComponent {
  readonly name: InputSignal<string>;
  readonly greet: OutputEmitterRef<string>;
  static ɵcmp: ɵɵComponentDeclaration<
    HelloWorldComponent, "hello-world", never,
    { name: { alias: "name"; required: true } },
    { greet: "greet" },
    never, never, true, never
  >;
}
```

## Environment

- `@oxc-angular/vite`: see package.json
- `tsdown`: see package.json
- `@angular/core`: ^21.0.0
