import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { DummyjsonAuthSignInClient, DummyjsonClient } from './libs/dummyjson';
import { errorToString } from './libs/utils';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  readonly #dummyjsonAuthSignInClient = inject(DummyjsonAuthSignInClient);
  readonly #dummyjsonClient = inject(DummyjsonClient);

  protected readonly user = this.#dummyjsonClient.getMe();
  protected readonly userError = computed(() =>
    errorToString(this.user.error())
  );

  protected readonly quote = this.#dummyjsonClient.getRandomQuote();
  protected readonly quoteError = computed(() =>
    errorToString(this.quote.error())
  );

  protected clearToken() {
    this.#dummyjsonAuthSignInClient.clearToken();
  }
}
