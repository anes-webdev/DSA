export class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

export default class LinkedList {
  constructor(value) {
    const newNode = new Node(value);
    this.head = newNode;
    this.tail = this.head;
    this.length = 1;
  }
  push(value) {
    const newNode = new Node(value);
    // When, head and tail are null:
    // We might pop or shift last remaining item:
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }
  pop() {
    let popped;
    if (!this.head) {
      throw new Error("There is not item");
    } else if (!this.head.next) {
      // This is the last item:
      popped = this.head;
      this.head = null;
      this.tail = null;
    } else {
      const recursive = (node) => {
        if (node.next && !node.next.next) {
          this.tail = node;
          popped = node.next;
          node.next = null;
        } else {
          recursive(node.next);
        }
      };
      recursive(this.head);
    }
    this.length--;
    return popped;
  }
  // This is better for interviews:
  popWithWhile() {
    if (!this.head) return undefined;
    let temp = this.head;
    let pre = this.head;
    while (temp.next) {
      pre = temp;
      temp = temp.next;
    }
    // So after that we have access to last and pre node:
    this.tail = pre;
    this.tail.next = null;
    this.length--;
    // It is the last item:
    if (this.length === 0) {
      this.tail = null;
      this.head = null;
    }
    return temp;
  }
  unshift(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
    return this;
  }
  shift() {
    if (!this.head) return undefined;
    const temp = this.head;
    this.head = this.head.next;
    temp.next = null;
    this.length--;
    // When we have 1 item:
    if (this.length === 0) {
      this.tail = null;
    }
    return temp;
  }
  get(index) {
    if (index > this.length - 1 || index < 0) return undefined;
    if (index === this.length - 1) return this.tail;
    let temp = this.head;
    for (let i = 0; i < index; i++) {
      temp = temp.next;
    }
    return temp;
  }
  set(index, value) {
    const temp = this.get(index);
    if (temp) {
      temp.value = value;
      return true;
    }
    return false;
  }
  insert(index, value) {
    if (index < 0 || index > this.length) return false;
    if (index === 0) return this.unshift(value);
    if (index === this.length) return this.push(value);
    // There are several nodes, We're adding to the middle:
    const newNode = new Node(value);
    let pre = this.get(index - 1);
    let current = pre.next;
    newNode.next = current;
    pre.next = newNode;
    this.length++;
    return true;
  }
  remove(index) {
    if (index < 0 || index >= this.length) return false;
    if (index === 0) return this.shift();
    if (index === this.length - 1) return this.pop();
    // Here, There are several nodes, We're adding to the middle:
    const before = this.get(index - 1);
    const temp = before.next;
    // 1: point before node => next
    before.next = temp.next;
    // 2: Remove pointer from current index
    // If you write this line first the list would break:
    temp.next = null;
    this.length--;
    return temp;
  }
  reverse() {
    let temp = this.head; // We store head (linked list) somewhere
    this.head = this.tail; // After storing, we can update it
    this.tail = temp; // Temp is actually previous head

    // So far, we have switched head <-> tail

    // Now lets switch pointers
    let prev = null; // Initially it's pointing to null (there is nothing before temp/prev head)
    let next; // In every iteration we need to store the rest of LinkedList (so we can change direction of pointers)

    // We'll have iterations per node:
    // In every iteration we need to change direction of temp:
    for (let i = 0; i < this.length; i++) {
      // At first we need to store the rest of linked list (don't want to change them):
      next = temp.next;
      // Then we switch the direction of temp pointer:
      temp.next = prev; // Main action

      // Then we need to move prev & temp forward
      // To prepare them for the next iteration
      prev = temp;
      temp = next;
    }
    return this;
  }
}

// let myLinkedList = new LinkedList(0);
// myLinkedList.push(1);
// myLinkedList.push(2);
// myLinkedList.push(3);

// myLinkedList.remove(2);
// console.log(myLinkedList);
