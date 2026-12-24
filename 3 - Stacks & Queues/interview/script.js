// Q1: Write the push method to add an item onto a stack that is implemented with an array:
// Q2: Implement a method called pop() for the Stack class that we created in the last exercise.  The method removes and returns the top element from the stack.

export default class Stack {
  constructor() {
    this.stackList = [];
  }

  push(value) {
    this.stackList.push(value);
  }

  pop() {
    return this.stackList.pop();
  }

  size() {
    return this.stackList.length;
  }

  peek() {
    return this.stackList[this.stackList.length - 1];
  }

  isEmpty() {
    return this.stackList.length === 0;
  }
}

// Tests:

// const stack = new Stack();
// stack.push(1);
// stack.push(2);

// console.log(stack.peek());

// Q3: Implement a function called reverseString() that takes a string as input and returns a new string with its characters reversed, using the Stack class provided.

function reverseString(string) {
  let result = "";
  const stack = new Stack();
  // We can use this loop for string and arrays::
  for (const char of string) {
    stack.push(char);
  }

  while (!stack.isEmpty()) {
    result += stack.pop();
  }
  return result;
}
// Test:
// console.log(reverseString("Hello"));

// Q4: Implement a function called isBalancedParentheses() that checks if a given string containing parentheses is balanced or not.

function isBalancedParentheses(string) {
  const stack = new Stack();
  for (const char of string) {
    if (char === "(") {
      stack.push(char);
    } else {
      if (stack.isEmpty()) return false;
      stack.pop();
    }
  }
  return stack.isEmpty();
}
// Test:
// console.log(isBalancedParentheses("(()")); // false
// console.log(isBalancedParentheses("())")); // false
// console.log(isBalancedParentheses("((()))")); // true
// console.log(isBalancedParentheses("()()()(())")); // true

// Q5: Implement a function called sortStack() that takes a stack of integers as input and sorts the stack in ascending order (with the smallest element on top) using an additional temporary stack.
// [3,1,4,2] => [4,3,2,1]

function sortStack(stack) {
  const tempStack = new Stack();
  while (!stack.isEmpty()) {
    const temp = stack.pop();

    while (!tempStack.isEmpty() && tempStack.peek() > temp) {
      const last = tempStack.pop();
      stack.push(last);
    }
    tempStack.push(temp);
  }

  while (!tempStack.isEmpty()) {
    const temp = tempStack.pop();
    stack.push(temp);
  }
  return stack;
}

// Test:

const stack = new Stack(); // [3,1,4,2]
stack.push(3);
stack.push(1);
stack.push(4);
stack.push(2);

console.log(sortStack(stack));

// Q6: Implement a method called enqueue() for a MyQueue class that adds a new element to the end of the queue. The MyQueue class should use two Stack objects to store and manipulate the elements.

class MyQueue {
  constructor() {
    this.queueList = new Stack();
    this.tempList = new Stack();
  }
  isEmpty() {
    return this.queueList.isEmpty();
  }
  enqueue(value) {
    while (!this.queueList.isEmpty()) {
      this.tempList.push(this.queueList.pop());
    }
    this.queueList.push(value);
    while (!this.tempList.isEmpty()) {
      this.queueList.push(this.tempList.pop());
    }
  }

  dequeue() {
    return this.queueList.pop();
  }

  peek() {
    return this.queueList.peek();
  }
}

// Test:

const queue = new MyQueue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);

console.log(queue.dequeue());
console.log(queue.dequeue());
console.log(queue.dequeue());