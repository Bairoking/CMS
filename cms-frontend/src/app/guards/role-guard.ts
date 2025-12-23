import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { isPlatformBrowser } from "@angular/common";
import { PLATFORM_ID } from "@angular/core";
import { AuthService } from "../services/auth.service";

export function roleGuard(allowedRoles: string[]) {
  return () => {
    const router = inject(Router);
    const auth = inject(AuthService);
    const platformId = inject(PLATFORM_ID);

    if (!isPlatformBrowser(platformId)) {
      return false;
    }

    const role = auth.getRole();
    if (!role || !allowedRoles.includes(role)) {
      router.navigate(['/not-authorized']);
      return false;
    }

    return true;
  };
}
