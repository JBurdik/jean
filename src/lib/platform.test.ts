import { describe, expect, it } from 'vitest'
import { getDesktopPlatform, getNativeAppBodyClasses } from './platform'

describe('getDesktopPlatform', () => {
  it('detects macOS platforms', () => {
    expect(getDesktopPlatform('MacIntel')).toBe('macos')
  })

  it('detects Windows platforms', () => {
    expect(getDesktopPlatform('Win32')).toBe('windows')
  })

  it('defaults unknown desktop platforms to linux', () => {
    expect(getDesktopPlatform('Linux x86_64')).toBe('linux')
    expect(getDesktopPlatform('X11')).toBe('linux')
  })
})

describe('getNativeAppBodyClasses', () => {
  it('returns native and platform-specific body classes', () => {
    expect(getNativeAppBodyClasses('MacIntel')).toEqual([
      'native-app',
      'platform-macos',
    ])
    expect(getNativeAppBodyClasses('Win32')).toEqual([
      'native-app',
      'platform-windows',
    ])
    expect(getNativeAppBodyClasses('Linux x86_64')).toEqual([
      'native-app',
      'platform-linux',
    ])
  })
})
