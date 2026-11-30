import LinkedList from "./Linked List/learning/script.js";
import { Node } from "./Linked List/learning/script.js";

// Q1: Find the middle node in a linked list:

// 1,(2),(3),4  => Here both 2, 3 can be middle
// 1,2,(3),4,5

function findMiddle(head) {
  let slow = head;
  let fast = head;
  // fast?.next gives second middle, fast?.next?.next gives first middle
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// Test:

// const linkedList = new LinkedList(1);
// linkedList.push(2);
// linkedList.push(3);
// linkedList.push(4);
// linkedList.push(5);
// linkedList.push(6);
// linkedList.push(7);
// linkedList.push(8);

// console.log(findMiddle(linkedList.head));

//
//
//

// Q2: Check if a linked list has a cycle or not?
// When a node points to a prev node

function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
    // If there is a cycle they will meet each other (2 fast,slow runners in a lop):
    // If there is not cycle fast will become null
    // The performance is O (n)
    if (slow === fast) return true;
  }
  return false;
}

// const node1 = { value: 1, next: null };
// const node2 = { value: 2, next: null };
// const node3 = { value: 3, next: null };
// const node4 = { value: 4, next: null };

// node1.next = node2;
// node2.next = node3;
// node3.next = node4;
// node4.next = node2;

// console.log(hasLoop(node1));

//
//
//

// Q3: Find the nth node from end:

function findFromEnd(head, n) {
  if (n < 1) return null;
  let slow = head;
  let fast = head;
  // The distance between slow and fast must be n - 1:
  // So we move fast, forward:
  for (let i = 1; i < n; i++) {
    if (fast?.next) {
      fast = fast.next;
    } else {
      return null;
    }
  }
  // Then, we move fast and slow with the same speed
  // So when fast reaches to the end the placement of slow is n:
  while (fast?.next) {
    fast = fast.next;
    slow = slow.next;
  }
  return slow;
}

// const linkedList = new LinkedList(1);
// linkedList.push(2);
// linkedList.push(3);
// linkedList.push(4);
// linkedList.push(5);

// console.log(findFromEnd(linkedList.head, 1));

//
//
//

// Q4: Remove duplicates from a linked list:
// O (n^2)
function removeDuplicates(head) {
  // We Don't want to update head itself So:
  let current = head;
  while (current) {
    let runner = current;
    while (runner?.next) {
      if (runner.next.value === current.value) {
        let duplicate = runner.next;
        let temp = runner.next.next;
        duplicate.next = null;
        runner.next = temp;
      } else {
        runner = runner.next;
      }
    }
    current = current.next;
  }
  return head;
}

// O (n) - This has a better performance:
function removeDuplicatesSet(head) {
  let current = head;
  let prev = null;
  const values = new Set();
  while (current) {
    if (values.has(current.value)) {
      prev.next = current.next;
    } else {
      values.add(current.value);
      prev = current;
    }
    current = current.next;
  }
  return head;
}

// const linkedList = new LinkedList(1);
// linkedList.push(1);
// linkedList.push(1);
// linkedList.push(1);
// linkedList.push(2);
// linkedList.push(2);
// linkedList.push(1);
// linkedList.push(2);

// console.log(removeDuplicatesSet(removeDuplicatesSet(linkedList.head)));

// Q5: Binary to decimal (I skipped this question)

// Q6: Partition List:

function partitionList(head, x) {
  let smaller = new Node();
  let larger = new Node();
  let smallerTail = smaller;
  let largerTail = larger;

  let current = head;
  while (current) {
    // Store the rest of it:
    let temp = current.next;
    // Then remove pointer:
    current.next = null;
    if (current.value >= x) {
      largerTail.next = current;
      largerTail = current;
    } else {
      smallerTail.next = current;
      smallerTail = current;
    }
    current = temp;
  }
  // The first node in larger tail is undefined (so skip it):
  smallerTail.next = larger.next;
  // The first node skipped:
  return smaller.next;
}

// const linkedList = new LinkedList(3);
// linkedList.push(4);
// linkedList.push(5);
// linkedList.push(10);
// linkedList.push(2);
// linkedList.push(1);

// console.log(partitionList(linkedList.head, 3));

//
//
//
//

// Q7: Reverse between

// We use a different method for reversing,
// We move each node to the beginning of the list
// We should do it in the way to not lose the rest of the list
// So the order of updating pointers is very important
function reverseBetweenSec(head, start, end) {
  if (!head) return;
  // We use node, because when start is 0, prev node will be null!
  const dummy = new Node(0);
  dummy.next = head;
  // Previous node:
  let prev = dummy;

  // Find the node before starting index:
  for (let i = 0; i < start; i++) {
    prev = prev.next;
  }
  // Find current node:
  let current = prev.next;
  // Now for each iteration, we move nodes into beginning of reverse list:
  // And for moving nodes we always need prev to point to the moved node
  for (let i = 0; i < end - start; i++) {
    const temp = current.next; // Store the rest
    // We want to move temp to the beginning
    // But, we don't want to lose the rest after temp (temp.next) so:
    current.next = temp.next;
    // Now we can update temp.next, temp points to the first node of reverse list:
    temp.next = prev.next;
    prev.next = temp;
    // For second iteration:
    // The current is already moved forward
    // So we only have to update the temp value
  }

  return dummy.next;
}

// const linkedList = new LinkedList(1);
// linkedList.push(2);
// linkedList.push(3);
// linkedList.push(4);
// linkedList.push(5);
// linkedList.push(6);

// console.log(reverseBetween(linkedList.head, 0, 3));

// Q8: Swap pairs:

function swapPairs(head) {
  if (!head) return null;

  const dummy = new Node(0);
  dummy.next = head;

  let prev = dummy;
  let first = prev.next;

  while (first?.next) {
    let second = first.next;
    let rest = second.next;

    first.next = rest;
    second.next = first;
    prev.next = second;

    prev = first;
    first = rest;
  }
  return dummy.next;
}

// const linkedList = new LinkedList(1);
// linkedList.push(2);
// linkedList.push(3);
// // linkedList.push(4);
// // linkedList.push(5);
// // linkedList.push(6);

// console.log(swapPairs(linkedList.head));
