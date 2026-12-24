import { Node } from "../../2 - Linked List/learning/script.js";

export default class Stack {
  constructor(value) {
    const newNode = new Node(value);
    this.top = newNode;
    this.length = 1;
  }

  push(value) {
    const newNode = new Node(value);
    if (this.length === 0) {
      this.top = newNode;
    } else {
      newNode.next = this.top;
      this.top = newNode;
    }
    this.length++;
    return this;
  }

  pop() {
    if (this.length === 0) return undefined;
    const temp = this.top;
    this.top = this.top.next;
    temp.next = null;

    this.length--;
    return temp;
  }
}

/// Testing:

// const stack = new Stack(10);
// stack.push(20);
// stack.push(30);
// stack.pop();
// stack.pop();
// console.log(stack.pop());
// console.log(stack);

export class Queue {
  constructor(value) {
    const newNode = new Node(value);
    this.first = newNode;
    this.last = newNode;
    this.length = 1;
  }

  enqueue(value) {
    const newNode = new Node(value);
    if (this.length === 0) {
      this.first = newNode;
      this.last = newNode;
    } else {
      this.last.next = newNode;
      this.last = newNode;
    }
    this.length++;
    return this;
  }

  dequeue() {
    // review this code:
    if (this.length === 0) return undefined;
    const temp = this.first;
    this.first = this.first.next;
    temp.next = null;
    if (this.length === 1) this.last = null;

    this.length--;
    return temp;
  }

}

// Tests: 

// const queue = new Queue(10);
// queue.enqueue(20);
// queue.enqueue(30);

// queue.dequeue1();
// queue.dequeue1();
// queue.dequeue1();
// console.log(queue);

