import {Injectable} from '@angular/core';

@Injectable({providedIn: 'root'})
export class ShareLink {
  // Copies an absolute page URL so the link works when opened from another device.
  async copy(path: string): Promise<void> {
    const url = new URL(path, window.location.origin).toString();

    try {
      await navigator.clipboard.writeText(url);
      window.alert('Link copied to clipboard.');
    } catch (error) {
      console.error('Could not copy the share link:', error);
      window.alert(`Could not copy the link. Copy it manually: ${url}`);
    }
  }
}
