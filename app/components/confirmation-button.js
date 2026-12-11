import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class ConfirmationButton extends Component {
  @tracked showModal = false;
  @tracked error;

  confirm = async () => {
    try {
      this.error = undefined;
      await this.args.onConfirm();
    } catch (err) {
      console.error('Error performing action', err);
      this.error = err;
    }
  }
  hideModal = () => {
    this.showModal = false;
    this.error = undefined;
  }
}
