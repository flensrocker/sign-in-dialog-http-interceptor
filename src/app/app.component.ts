import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';

import { MatButtonModule } from '@angular/material/button';

import { DummyjsonAuthSignInClient, DummyjsonClient } from './libs/dummyjson';
import { errorToString } from './libs/utils';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  readonly #dummyjsonAuthSignInClient = inject(DummyjsonAuthSignInClient);
  readonly #dummyjsonClient = inject(DummyjsonClient);

  protected readonly user = rxResource({
    loader: () => this.#dummyjsonClient.getMe(),
  });
  protected readonly userError = computed(() =>
    errorToString(this.user.error())
  );

  protected readonly quote = rxResource({
    loader: () => this.#dummyjsonClient.getRandomQuote(),
  });
  protected readonly quoteError = computed(() =>
    errorToString(this.quote.error())
  );

  protected clearToken() {
    this.#dummyjsonAuthSignInClient.clearToken();
  }
}
