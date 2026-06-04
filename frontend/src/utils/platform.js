/**
 * Platform detection utilities for Capacitor/Web hybrid app.
 * Import this wherever you need to check if running inside the native iOS/Android app.
 */
import { Capacitor } from '@capacitor/core';

/** Returns true when the app is running inside a Capacitor native shell (iOS/Android) */
export const isNative = () => Capacitor.isNativePlatform();

/** Returns true when running specifically on iOS */
export const isIOS = () => Capacitor.getPlatform() === 'ios';

/** Returns true when running specifically on Android */
export const isAndroid = () => Capacitor.getPlatform() === 'android';

/** Returns true when running in a regular web browser */
export const isWeb = () => Capacitor.getPlatform() === 'web';
