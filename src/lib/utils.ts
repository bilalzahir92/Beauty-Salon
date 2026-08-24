/** Dispatch a request to pre-select a service in the appointment form. */
export function requestService(serviceName: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<string>("anumz:select-service", { detail: serviceName })
    );
  }
}
