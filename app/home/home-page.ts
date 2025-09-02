import { Frame } from '@nativescript/core';

export function onNavigateTap() {
  Frame.topmost().navigate('~/pages/counter/counter-page');
}
