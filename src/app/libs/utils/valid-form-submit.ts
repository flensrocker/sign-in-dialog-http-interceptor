import { AbstractControl, FormSubmittedEvent } from '@angular/forms';
import { Observable, filter, map, share } from 'rxjs';

import type { FormValueOf } from './form-value-of';

/**
 * Returns an observable which emits the raw value of the control when the control is valid and submitted.
 * Can be used to declaratively react to form submissions.
 */
export const validFormSubmit = <TControl extends AbstractControl>(
  form: TControl
): Observable<FormValueOf<TControl>> => {
  return form.events.pipe(
    filter(
      (event) =>
        event instanceof FormSubmittedEvent && event.source.status === 'VALID'
    ),
    map((event) => event.source.getRawValue()),
    share()
  );
};
