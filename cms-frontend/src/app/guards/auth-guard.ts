import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { isPlatformBrowser } from "@angular/common";
import { PLATFORM_ID } from "@angular/core";

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // Prevent localStorage crash during SSR
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const token = localStorage.getItem("accessToken");
  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
