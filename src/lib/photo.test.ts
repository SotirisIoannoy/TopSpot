import { describe, expect, it } from 'vitest';
import { creditLabel, creditTail, focusPosition, photoSrc, photoSrcSet, photoUrl, photoWidths } from './photo';

describe('photo files', () => {
  it('names files <id>-<width>.webp under photos/', () => {
    expect(photoUrl('sounio', 1080)).toBe('/photos/sounio-1080.webp');
    expect(photoUrl('sounio', 240, '/topspot/')).toBe('/topspot/photos/sounio-240.webp');
    expect(photoUrl('sounio', 240, '/topspot')).toBe('/topspot/photos/sounio-240.webp');
    expect(photoSrc('vf-hydra')).toBe('/photos/vf-hydra-640.webp');
  });

  it('builds a 240 / 640 / 1080 srcset', () => {
    expect(photoSrcSet('sounio', {})).toBe(
      '/photos/sounio-240.webp 240w, /photos/sounio-640.webp 640w, /photos/sounio-1080.webp 1080w',
    );
  });

  it('uses maxW as the largest width when the source was smaller', () => {
    expect(photoWidths({ maxW: 960 })).toEqual([240, 640, 960]);
    expect(photoSrcSet('balos', { maxW: 720 })).toContain('/photos/balos-720.webp 720w');
    expect(photoSrcSet('balos', { maxW: 720 })).not.toContain('1080');
  });

  it('turns the focal point into object-position', () => {
    expect(focusPosition({ focus: [50, 45] })).toBe('50% 45%');
  });
});

describe('credit line', () => {
  it('says the licence and whether it was cropped', () => {
    expect(creditTail({ licence: 'CC BY-SA 4.0', cropped: true })).toBe('CC BY-SA 4.0 · cropped');
    expect(creditTail({ licence: 'public domain', cropped: false })).toBe('public domain');
  });

  it('gives screen readers the full sentence', () => {
    expect(creditLabel({ author: 'Jane Doe', licence: 'CC BY 2.0', cropped: true })).toBe(
      'Sample photo by Jane Doe, CC BY 2.0, cropped. Opens Wikimedia Commons.',
    );
  });
});
