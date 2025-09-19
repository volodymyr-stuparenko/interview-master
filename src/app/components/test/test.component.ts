import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TrancatePipe } from '../../pipes/trancate.pipe';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule, FormsModule, TrancatePipe],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss',
})
export class TestComponent {
  title = 'This is interpolation!';
  firstName = 'Volodymyr';
  lastName = 'Stuparenko';

  isEnabled: boolean = false;

  isActive: boolean = false;
  isDisabled: boolean = true;

  isClickedState: boolean = false;

  inputText: string = 'Text';

  // -----------------------------------------------------

  @Input() childMessage: string = '';

  @Output() messageFromChild = new EventEmitter<string>();

  items = [
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Orange' },
    { id: 4, name: 'Kiwi' },
    { id: 5, name: 'Grape' },
  ];

  appState = '';

  today = new Date();
  longText = 'Дуже довгий текст, який необхідно обрізати';

  // -----------------------------------------------------

  getFullName() {
    return `My name is ${this.firstName} ${this.lastName}`;
  }

  toggleState() {
    this.isClickedState = true;
  }

  sendMessageToParent() {
    this.messageFromChild.emit('I am your son!');
  }
}
