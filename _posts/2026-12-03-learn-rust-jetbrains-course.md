---
layout: post
title: Learn Rust with JetBrains Academy
image: https://unsplash.com/photos//download?w=437
thumb: https://unsplash.com/photos//download?w=437
author: tushar sharma 
skipImage: true
tags:
 - rust
thumb: https://img.youtube.com/vi/yzL8aV_8Vno/hqdefault.jpg
image: https://img.youtube.com/vi/yzL8aV_8Vno/hqdefault.jpg
category: blog
---


[Learn Rust on JetBrains Academy](https://academy.jetbrains.com/course/16631) <!-- truncate_here -->

[Learn Rust on JetBrains Academy](https://academy.jetbrains.com/course/16631)

## Dec 3, 2026

I am using **Rust Rover** IDE for this course. To open the course

```
Welcome screen → Learn → Learn Rust.
```

A simple hello world program.


```rust
fn main() {
    println!("hello, world");
}
```

> Why does `println!` have a `!`? It's a macro call instead of a fucntion call.

By default, variables are immutable in Rust.

```rust
fn main() {
    let x = 5;
    x = 6; // Compile error
}
```

Add `mut` to make a variable **mutable**.


```rust
fn main() {
    let mut x = 5;
    println!("{x}");
    x = 6;
    println!("{x}");
}
```

> When to use mutation? If you have a large data structure, mutation will help save memory as it won't be making copies of it. However for smaller data structure, immutablity is prefered as it will make more safe and functional.

### What are constants?

- Always immutable
- Can be declared inside a function or at module scope
- use Uppercase convention

```rust
const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;
```

### What is Shadowing?

Redeclare a variable with same name.

```rust
fn main() {
    let x = "hello";
    println!("{x}");
    let x = 3;
    println!("{x}");
}
```

How is this different from using `mut`?

```rust
fn main() {
    let mut x = "hello";
    x = 3; // Compile error
}
```

`let` creates a new binding each time, so the new `x` can have a different type. With `mut`, I'm assigning a new value to the same `x`, so the type has to stay the same.

Rust is statically typed. The compiler knows the types at compile time and can often figure them out from the code. Scalar types represent a single value.

1. integers
2. floating-point numbers
3. booleans
4. characters

In Go, a declared `bool` gets the zero value `false`. In Rust, a local variable can be declared before it's initialized, but it needs a value before I can read it.

```rust
fn main() {
    let is_evening: bool;
}
```

This compiles with an unused variable warning. What happens if I try to use it?


```rust
fn main() {
    let is_evening: bool;

    if is_evening {
        println!("it's evening");
    }
}
```

Compile error. `is_evening` hasn't been initialized.
