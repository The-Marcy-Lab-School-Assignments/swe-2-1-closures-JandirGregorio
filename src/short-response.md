# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

The core principles of **encapsulation** are separation of concers, data privacy, and the bundling of data and methods into a single object. You can have an object with data and methods that follow a similar functionality. **Encapsulation** also offers the (((feature))) of having data that cannot be accessed or modified outside the function where it exists. It promises consistent and predictable code.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1, 2, 3, 4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

**Closure** refers to a function that exists within a function, an outer and an inner function. Usually the inner function references the data passed in to the outter function or the data within the outter function's scope.

In the example above, the outter function is `multiplyNumsBy` and the inner function is the callback passed into `map`: `(num) => num * multiplier`. The anonymous callback references the parameter passed into `multiplyNumsBy`.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`);
    },
  };
  return animal;
};

const betty = makeAnimal("betty", "cat", "meow");
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal("bugs", "bunny", "whatsup doc");
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The `this` keyword references the object that is currently being used in.

The problem is that `makeNoise()` is declared as an **arrow function**. The function tries to access the data within the object using `this`. However, when it uses `this`, it's referencing its parent's scope. In this case, the `animal` object's scope is the global object. Since `name` and `species` do not exist in the global object, they cannot be referenced. This is why it's returning undefined instead of the values.

To fix this, we need to do the following:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${name} the ${species} says ${sound}`);
    },
  };
  return animal;
};

const betty = makeAnimal("betty", "cat", "meow");
betty.makeNoise(); // betty the cat says meow

const bugs = makeAnimal("bugs", "bunny", "whatsup doc");
bugs.makeNoise(); // bugs the bunny says says whatsup doc
```
