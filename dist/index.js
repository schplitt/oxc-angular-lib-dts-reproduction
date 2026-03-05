import * as i0 from "@angular/core";
import { ChangeDetectionStrategy, input, output } from "@angular/core";
//#region src/lib.ts
var HelloWorldComponent = class HelloWorldComponent {
	constructor() {
		this.name = input.required();
		this.greet = output();
	}
	static {
		this.ɵfac = function HelloWorldComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || HelloWorldComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ i0.ɵɵdefineComponent({
			type: HelloWorldComponent,
			selectors: [["hello-world"]],
			inputs: { name: [1, "name"] },
			outputs: { greet: "greet" },
			decls: 2,
			vars: 1,
			template: function HelloWorldComponent_Template(rf, ctx) {
				if (rf & 1) {
					i0.ɵɵelementStart(0, "p");
					i0.ɵɵtext(1);
					i0.ɵɵelementEnd();
				}
				if (rf & 2) {
					i0.ɵɵadvance();
					i0.ɵɵtextInterpolate1("Hello, ", ctx.name(), "!");
				}
			},
			encapsulation: 2,
			changeDetection: ChangeDetectionStrategy.OnPush
		});
	}
};
(typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HelloWorldComponent, {
	className: "HelloWorldComponent",
	filePath: "/home/schplitt/vsc/oxc-angular-lib-dts/src/lib.ts",
	lineNumber: 1
});
//#endregion
export { HelloWorldComponent };
