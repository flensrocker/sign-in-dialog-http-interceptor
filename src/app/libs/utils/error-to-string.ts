import { HttpErrorResponse } from '@angular/common/http';

export const errorToString = (error: unknown): string | null => {
  if (error == null || error === false || error === '') {
    return null;
  }

  if (typeof error === 'string') {
    return error;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (error instanceof HttpErrorResponse) {
    let e = error.error;
    try {
      e = JSON.parse(error.error);
    } catch {
      // ignore
    }
    let ret = errorToString(e);
    if (ret == null) {
      ret = error.message;
    }
    if (ret == null || ret === '') {
      ret = `${error.status}: ${error.statusText}`;
    }
    return ret;
  }

  try {
    return JSON.stringify(error);
  } catch {
    console.error(error);
    return 'unexpected error';
  }
};
