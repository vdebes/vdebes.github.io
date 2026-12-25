---
cle: my-first-coding-dojo-as-organizer
title: "My First Coding Dojo as Organizer"
description: "A first coding dojo at work, organized with a colleague and almost no experience — what went well, what to improve."
date: 2020-02-04
type: archive
serie: Coding dojo
---

Today I organized my first coding dojo at work with the help of a colleague. We both had almost no previous experience of this kind of event: I had only attended two as a participant (an event storming kata and a global day of code retreat). I "try to" practice TDD as much as possible, but I am not a specialist either.

The outcome of this event has proven you do not need much to start your own.

## Preparation

[The Coding Dojo Handbook](https://leanpub.com/codingdojohandbook) by Emily Bache has been of great help, even if I only read 25% of it. For a first, we accepted to start with just an approximate idea of the perfect dojo and to improve over the next iterations.

To save some time, I prepared a repository with a project setup and the minimal toolset to start coding: a bootstrap, a business class, a test class, a first green test, some fixtures, and of course a test framework. Participants only had to `git clone` and `composer install` to start… in an ideal world where you never leave the slightest detail aside.

### Things to improve

Indeed, we lost some time getting everyone able to commit on the kata repository. I should have told the participants what they needed (an IDE, a wifi connection, a GitHub account), collected their GitHub logins and invited them to the project prior to the dojo.

### Overall

Participants found the preparation OK and had no trouble getting in.

## Tools

Each of us came with his own computer. The randori was divided into 5-minute iterations involving a pair: a navigator and a driver. The driver shared his screen in a Slack conference call. This worked quite well.

We all used the same IDE, but with our own habits. Personally, when coding in TDD, I like to have a split screen: the test on the left, the tested class on the right. Some colleagues prefer the opposite, others the whole screen width for one file…

### Things to improve

On Slack, reading was a bit difficult. Next time we will increase the font size a bit to improve readability when sharing the screen.

As for people's different habits, we will do our best to define a more standardized approach to avoid confusion when the driver changes.

### Overall

We faced no crippling limitations when it came to the tools.

## Choice of the problem

The [Roman Numerals problem](https://codingdojo.org/kata/RomanNumerals/) appeared quick to grasp and difficult enough to solve, so its difficulty seemed well suited for a first dojo.

## Learnings

Briefly, participants agreed they learnt:

* to listen to each other, especially when being the driver;
* that it is sometimes difficult to express an idea or an intention clearly, especially when being the navigator;
* what egoless programming is, especially when one of us made a U-turn and adopted a completely different approach near the end. We all let him develop his idea and found he was on the right path to a solution, while the rest of us were pushing into a dead end;
* that it is sometimes difficult not to anticipate when being the driver, and not to start typing before the navigator gives instructions;
* IDE tips and tricks: during the first 10 minutes, each of us learnt at least one new tip.

## Conclusion

### ROTI

On 5: 3, 3, 4, 4, 5. Average: 3.8. Overall, this event has been welcomed both by developers and management, which is very encouraging.

### Things to improve

Because we wanted a randori and thought the problem was "not that hard", we aimed for something very dynamic, with very little time left for discussion. Many participants would have liked more time to define an approach before coding. So next time we will try another format, to leave more room for discussion.

### Next time

I step aside for the next iteration. My co-organizer will pair with another colleague, a participant this time, to organize the next dojo. This is a way to share knowledge and to help anyone eager to make this kind of event a true Agile ritual.

> That was fun! We will come again!
