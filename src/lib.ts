import { ChangeDetectionStrategy, Component, input, output } from '@angular/core'

@Component({
  selector: 'hello-world',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p>Hello, {{ name() }}!</p>`,
})
export class HelloWorldComponent {
  readonly name = input.required<string>()
  readonly greet = output<string>()
}
