import { Component, h, Prop } from '@stencil/core';

@Component({
  tag: 'minimal-card',
  shadow: true,
})
export class MinimalCard {
  @Prop() message = 'Hello';

  render() {
    return <p>{this.message}</p>;
  }
}
