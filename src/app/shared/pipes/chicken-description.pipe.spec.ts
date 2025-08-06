import { ChickenDescriptionPipe } from './chicken-description.pipe';

describe('ChickenDescriptionPipe', () => {
  it('create an instance', () => {
    const pipe = new ChickenDescriptionPipe();
    expect(pipe).toBeTruthy();
  });
});
