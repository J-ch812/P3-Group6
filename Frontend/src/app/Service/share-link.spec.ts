import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {ShareLink} from './share-link';

describe('ShareLink', () => {
  let writeText: ReturnType<typeof vi.fn>;
  let originalClipboard: PropertyDescriptor | undefined;

  beforeEach(() => {
    originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {writeText}
    });
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    if (originalClipboard) {
      Object.defineProperty(navigator, 'clipboard', originalClipboard);
    } else {
      Reflect.deleteProperty(navigator, 'clipboard');
    }
    vi.restoreAllMocks();
  });

  it('copies the absolute page URL and confirms success', async () => {
    await new ShareLink().copy('/paper-talk/42');

    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/paper-talk/42`);
    expect(window.alert).toHaveBeenCalledWith('Link copied to clipboard.');
  });

  it('shows the URL when the clipboard write fails', async () => {
    writeText.mockRejectedValue(new Error('Clipboard unavailable'));
    vi.spyOn(console, 'error').mockImplementation(() => {});

    await new ShareLink().copy('/published-template/7');

    expect(window.alert).toHaveBeenCalledWith(
      `Could not copy the link. Copy it manually: ${window.location.origin}/published-template/7`
    );
  });
});
