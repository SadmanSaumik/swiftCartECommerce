# JavaScript Basic Concepts

## 1) What is the difference between null and undefined?

### undefined

`undefined` মানে হলো একটি ভ্যারিয়েবল ডিক্লেয়ার করা হয়েছে কিন্তু তাকে কোনো ভ্যালু দেওয়া হয়নি।

```js
let x;
console.log(x); // undefined
```

এখানে `x` ডিক্লেয়ার করা হয়েছে, কিন্তু কোনো ভ্যালু দেওয়া হয়নি, তাই এটি `undefined`।

### null

`null` মানে হলো ইচ্ছাকৃতভাবে একটি ভ্যারিয়েবলকে খালি রাখা হয়েছে।

```js
let y = null;
console.log(y); // null
```

এখানে ডেভেলপার নিজে থেকে `null` সেট করেছে।

### মূল পার্থক্য

* `undefined` → JavaScript নিজে থেকে দেয় যখন ভ্যালু সেট করা হয় না
* `null` → ডেভেলপার ইচ্ছাকৃতভাবে সেট করে
* `undefined` মানে "value not assigned"
* `null` মানে "empty value"

---

## 2) What is the use of the map() function in JavaScript? How is it different from forEach()?

### map() কী?

`map()` একটি অ্যারের প্রতিটি উপাদানের উপর কাজ করে এবং একটি নতুন অ্যারে রিটার্ন করে।

```js
let numbers = [1, 2, 3];
let result = numbers.map(num => num * 2);

console.log(result); // [2, 4, 6]
```

এখানে নতুন একটি অ্যারে তৈরি হয়েছে।

### forEach() কী?

`forEach()` অ্যারের প্রতিটি উপাদানের উপর কাজ করে, কিন্তু নতুন অ্যারে তৈরি করে না।

```js
let numbers = [1, 2, 3];
numbers.forEach(num => {
  console.log(num * 2);
});
```
---

## 3) What is the difference between == and ===?

JavaScript-এ `==` এবং `===` তুলনা করার জন্য ব্যবহার হয়।

### == (Loose Equality)

এটি শুধু ভ্যালু তুলনা করে, টাইপ কনভার্ট করতে পারে।

```js
5 == "5" // true
```

এখানে string কে number এ কনভার্ট করা হয়েছে।

### === (Strict Equality)

এটি ভ্যালু এবং টাইপ দুটোই তুলনা করে।

```js
5 === "5" // false
```
কারণ number এবং string এক নয়।

### মূল পার্থক্য

* `==` → শুধু value compare করে
* `===` → value এবং type দুইটাই compare করে
* `===` ব্যবহার করা বেশি নিরাপদ

---

## ৪) async/await এর গুরুত্ব API data fetch করার ক্ষেত্রে

`async/await` ব্যবহার করে asynchronous code সহজভাবে লেখা যায়।

```js
async function getData() {
  const response = await fetch("https://api.example.com/data");
  const data = await response.json();
  console.log(data);
}
```

### এর সুবিধা

* কোড সহজে পড়া যায়
* synchronous code এর মতো দেখায়
* Promise handling সহজ হয়
* error handle করা সহজ (try...catch দিয়ে)
* API response আসা পর্যন্ত অপেক্ষা করে

---

## ৫) JavaScript Scope (Global, Function, Block)

Scope মানে হলো একটি ভ্যারিয়েবল কোথায় ব্যবহার করা যাবে।

### Global Scope

Global scope এর ভ্যারিয়েবল পুরো প্রোগ্রামে ব্যবহার করা যায়।

```js
let name = "Sadman";

function greet() {
  console.log(name);
}
```

### Function Scope

Function এর ভিতরে declare করা ভ্যারিয়েবল শুধু function এর ভিতরে ব্যবহার করা যায়।

```js
function test() {
  let age = 25;
  console.log(age);
}

// console.log(age); // Error
```

### Block Scope

Block scope `{}` এর ভিতরে সীমাবদ্ধ থাকে (`let` এবং `const` এর ক্ষেত্রে)।

```js
if (true) {
  let x = 10;
}

// console.log(x); // Error
```

### সংক্ষেপে

* Global Scope → সব জায়গা থেকে access করা যায়
* Function Scope → শুধু function এর ভিতরে access করা যায়
* Block Scope → শুধু block এর ভিতরে access করা যায়

---
