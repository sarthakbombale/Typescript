/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */

var addTwoNumbers = function(l1, l2) {
    let dummy = new ListNode(0);
    let current = dummy;

    let carry = 0;

    for (let p = l1, q = l2;
         p !== null || q !== null || carry > 0;) {

        let val1 = p !== null ? p.val : 0;
        let val2 = q !== null ? q.val : 0;

        let sum = val1 + val2 + carry;

        carry = Math.floor(sum / 10);

        let digit = sum % 10;

        current.next = new ListNode(digit);
        current = current.next;

        if (p !== null) p = p.next;
        if (q !== null) q = q.next;
    }

    return dummy.next;
};
