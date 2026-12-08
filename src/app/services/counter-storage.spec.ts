import { TestBed } from '@angular/core/testing';
import { CounterStorage } from './counter-storage';

describe('CounterStorage', () => {
  let service: CounterStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CounterStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
