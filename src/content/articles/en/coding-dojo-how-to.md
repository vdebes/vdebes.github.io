---
cle: coding-dojo-how-to
title: "Coding Dojo How-To"
description: "Getting started with coding dojos — advice on how to start, from my own experience and colored by my own opinions."
date: 2022-03-20
type: archive
serie: Coding dojo
---

It has been two years since [my first coding dojo as an organizer](/en/articles/my-first-coding-dojo-as-organizer/). I have probably organized four or five more such events since. This is not a lot, but it has been enough to raise some interest at my current tech company. Other teams heard about it and are jumping on the bandwagon. Some ask questions, some do not and start in their own style. For the first category, here is some advice about __how to start__, from my own experience and colored by my own opinions (maybe you will disagree sometimes).

## Learn the basics yourself

You could say __"hey, let's try this dojo thing and see how it goes"__, but you would risk failing to convince your audience if people are not as curious and enthusiastic as you are. For that very reason, because I want to have an immediate and strong impact, I prefer to get prepared and light up the path.

### Have some TDD experience

You probably do not need much when your audience is not familiar with TDD. My first dojo as an organizer was a few months after a global day of code retreat. I remember I was kinda noob with TDD by that time. I tried some simple katas at home after that, got hooked, and then I felt the urge to share.

### Learn from the best

I highly recommend reading [The Coding Dojo Handbook by Emily Bache](https://leanpub.com/codingdojohandbook). I think it jumpstarted my journey. It gave me:

* a better idea of the nature of the drill,
* its structures,
* the pitfalls to watch for,
* many ingredients to alter the flavors,
* and even katas to start with.

You can read an endless list of, sometimes contradictory, articles on the internet about coding dojos and TDD. But why would you waste time searching and sorting information when you can have everything you need to start in one book selling for a couple of bucks? I have no affiliation with the author, but I think she did great work with her book, and she deserves to be mentioned and to sell many copies of it.

## Prepare

Maybe one day you will be so used to the drill that you will come empty-handed, choose a problem the hour before the session, get in, type in some commands and start coding and/or facilitating. Before you (and I) reach this level of mastery…

The best is to prepare thoroughly:

* Make a git repository with all the necessary tooling installed and configured. A first test is a must-have.
* Choose a problem and explain it in a README file.
* Decide on the goal of the session (introduce TDD, illustrate refactoring or patterns, demo a new tool…).
* Choose the rules and constraints for the upcoming session.
* Match the problem and the rules, i.e. the overall difficulty, with the audience.
* Best is to solve the problem beforehand, once or several times. Doing so, you will spot the missing bits in your preparation: if you ask yourself questions, your audience probably will too.
* If you want participants to push their solutions to your repository, invite them a couple of days before the event and have them ready to push before the dojo starts.

## Emphasize the basics

When you learn a new thing, it is best to start small and stick to the basics. Basics are the foundations of a practice (like scales in music, footwork in boxing…), a place to come back to many times on the path to mastery (martial arts enthusiast and former krav maga instructor here).

The basics your group should master as soon as possible are:

* [TDD rules](http://butunclebob.com/ArticleS.UncleBob.TheThreeRulesOfTdd) and flow: baby steps, red-green-refactor. Always starting with a failing test can be counterintuitive for some and hard to grasp.
* Commit for every iteration, as small as it can be. This ensures you can roll back without loss if you get stuck in the next iteration.
* [Driver-navigator](https://martinfowler.com/articles/on-pair-programming.html#DriverAndNavigator) role segregation: neither should ever try to take the work from the other. The facilitator should watch for this, and the participants must follow a strict discipline for the drill to be smooth.

## Start small

Choose very simple katas for the first two or three sessions. You need to get used to facilitating such events, and your audience needs to get used to TDD.

Katas I would recommend:

* [Hello World](https://codingdojo.org/kata/Hello/): with bonus requirements, as an introduction to TDD.
* [Fizz Buzz](https://codingdojo.org/kata/FizzBuzz/): remains very simple, making room for some added constraints like ping-pong pair programming.
* [Tennis](https://codingdojo.org/kata/Tennis/): a tad more difficult, but not by much. Here you can decide on new constraints, depending on your group's latest progress.

Constraints and styles, by order of difficulty:

* Driver-navigator, limited to 3 to 5 minutes. Start high and decrease if you see the audience is not engaged enough.
* [Ping-pong](https://martinfowler.com/articles/on-pair-programming.html#PingPong) pair programming.
* [Test-commit-revert](https://www.honeybadger.io/blog/ruby-tcr-test-commit-revert/): be careful with this one, it is hard and sometimes frustrating for some. Try it on a problem the group has already solved and enjoyed. It will push them to find smaller steps than the first time.

There are many other constraints you can find in [__The Coding Dojo Handbook__](https://leanpub.com/codingdojohandbook) or imagine yourself. But beware, do not try too much too soon. Developers too have egos and emotions; if you make them fail too hard, it will impair their enjoyment. Remember these sessions should be intense but **FUN**.

## Iterate but do not deviate

Session after session, you will build an ideal of the practice, and I guess it is a good thing to envision a destination. In the meantime, if your first sessions are successful, you will see enthusiasm from your participants. So much that sometimes they will push many suggestions for the next sessions.

* Take note of all of them, hear what people say, write it down, find out what can help you improve. This feedback is gold, do not waste it.
* Also learn when to say "it is not how I view things, why don't **you** try it that way?". With this stance, you stay focused on the basics at first, and on where you planned to go, but you also onboard someone else in the process. The more events we organize, the better, I guess. So accept different opinions, encourage people to give it a try, stay kind and helpful, favor discussion, offer help. I see no competition in organizing such events; on the contrary, I personally aim at spreading the fire.

## Conclusion

### Personal opinions

* A coding dojo can illustrate many things, but TDD is the basic one. Before trying to innovate, I would recommend sticking to the basics. I tried to innovate myself: it is a lot of work, with uncertainty about the result. In the beginning, I want to create momentum, and enjoying ourselves is the best way to create momentum in my opinion.
* During a dojo, participants should be under some kind of pressure. Time, complexity and constraints should aim at pushing them into the zone (even reaching a flow state). Check their engagement regularly and adapt quickly, raising or lowering the pressure with constraints.
* If you disagree with some or all of this, then find your own style and share it. Diversity will help sort out what works and what does not.

### Overall

This is only the beginning of the journey for me. I plan on bringing this to my next company and sharing it with as many people as possible. Next, I plan on publishing some cheat sheets for the facilitator, about the ping-pong flow, test-commit-revert, or some experiments of my own. Stay tuned!
