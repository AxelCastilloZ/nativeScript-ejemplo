import { EventData, Observable, Page, Frame } from '@nativescript/core';

class CounterViewModel extends Observable {
  constructor() {
    super();
    this.set('count', 0);
  }

  increment() {
    const current = this.get('count') as number;
    this.set('count', current + 1);
  }

  reset() {
    this.set('count', 0);
  }
}

let vm: CounterViewModel;

export function onNavigatingTo(args: EventData) {
  const page = args.object as Page;
  if (!vm) {
    vm = new CounterViewModel();
  }
  page.bindingContext = vm;
}

export function onIncrement() {
  vm.increment();
}

export function onReset() {
  vm.reset();
}

export function onBack() {
  Frame.topmost().goBack();
}
