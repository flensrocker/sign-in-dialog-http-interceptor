import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, Resource } from '@angular/core';

import * as v from 'valibot';

import {
  DummyjsonQuote,
  DummyjsonQuoteSchema,
  DummyjsonUser,
  DummyjsonUserSchema,
} from './dummyjson.types';

@Injectable({
  providedIn: 'root',
})
export class DummyjsonClient {
  readonly #baseUrl = 'https://dummyjson.com/auth';
  readonly #client = inject(HttpClient);

  getMe(): Resource<DummyjsonUser | undefined> {
    return httpResource(() => ({
      url: `${this.#baseUrl}/me`,
      map: (response: unknown) => v.parse(DummyjsonUserSchema, response),
    }));
  }

  getRandomQuote(): Resource<DummyjsonQuote | undefined> {
    return httpResource(() => ({
      url: `${this.#baseUrl}/quotes/random`,
      map: (response: unknown) => v.parse(DummyjsonQuoteSchema, response),
    }));
  }
}
