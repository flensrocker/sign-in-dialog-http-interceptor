import { Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';

import { map } from 'rxjs';

/**
 * Creates a signal which is true if the status of the control is "not valid".
 * This is usefull for disabling a submit button while the form is not valid.
 *
 * ```
 * readonly form: FormGroup = ...;
 * readonly submitting: Signal<boolean> = ...;
 *
 * readonly submitDisabled = computed(() => {
 *   const notValid = formNotValid(this.form);
 *   const busy = this.submitting();
 *   return notValid || busy;
 * });
 * ```
 */
export const formNotValid = <TControl extends AbstractControl>(
  form: TControl
): Signal<boolean> => {
  const formStatus$ = form.statusChanges.pipe(
    map((status) => status !== 'VALID')
  );

  return toSignal(formStatus$, {
    initialValue: form.status !== 'VALID',
  });
};
