import { describe, expect, it } from 'vitest';
import { buildHoplink, isValidHoplink, sanitizeTid, TID_MAX_LENGTH } from '@/lib/hoplink';

describe('sanitizeTid', () => {
  it('keeps letters, digits, dash and underscore', () => {
    expect(sanitizeTid('fb_ad-01')).toBe('fb_ad-01');
  });
  it('strips characters that could alter the URL', () => {
    expect(sanitizeTid('abc&x=1#frag <script>')).toBe('abcx1fragscript');
  });
  it('limits length and returns undefined for empty input', () => {
    expect(sanitizeTid('a'.repeat(200))).toHaveLength(TID_MAX_LENGTH);
    expect(sanitizeTid('')).toBeUndefined();
    expect(sanitizeTid('&&&')).toBeUndefined();
    expect(sanitizeTid(null)).toBeUndefined();
  });
});

describe('buildHoplink', () => {
  const hop = 'https://hop.clickbank.net/?affiliate=me&vendor=prod';
  it('adds tid and keeps existing params', () => {
    const out = new URL(buildHoplink(hop, 'campaign1'));
    expect(out.searchParams.get('tid')).toBe('campaign1');
    expect(out.searchParams.get('affiliate')).toBe('me');
    expect(out.searchParams.get('vendor')).toBe('prod');
  });
  it('replaces an existing tid', () => {
    expect(new URL(buildHoplink(`${hop}&tid=old`, 'new')).searchParams.getAll('tid')).toEqual(['new']);
  });
  it('returns the hoplink unchanged without a valid tid', () => {
    expect(buildHoplink(hop, undefined)).toBe(hop);
    expect(buildHoplink(hop, '%%')).toBe(hop);
  });
});

describe('isValidHoplink', () => {
  it('accepts http(s) only', () => {
    expect(isValidHoplink('https://example.com/x')).toBe(true);
    expect(isValidHoplink('javascript:alert(1)')).toBe(false);
    expect(isValidHoplink('not a url')).toBe(false);
  });
});

describe('ClickBank hoplink with tid', () => {
  const hop = 'https://YOUR_NICKNAME.BLUEFX01.hop.clickbank.net';

  it('appends a sanitised tid to a bare ClickBank hoplink', () => {
    expect(buildHoplink(hop, 'fb_reels-01')).toBe('https://your_nickname.bluefx01.hop.clickbank.net/?tid=fb_reels-01');
  });

  it('drops characters that could inject extra parameters', () => {
    const out = new URL(buildHoplink(hop, 'a&cbpage=evil'));
    expect(out.searchParams.get('tid')).toBe('acbpageevil');
    expect(out.searchParams.has('cbpage')).toBe(false);
  });
});
