---
title: Intro to V8 - Part 1
description: Building our environment for the Math.expm1 bug
date: 2026-12-19
tag: V8
---

There will be 3 to 4 posts where I describe my first experience delving into browser exploitation.
This is not because I have some new groundbreaking analysis, but because my own personal life and schedule getting in the way.
I still hope that a novice's perspective is useful (or atleast amusing).

Unsure where to start, I did a search for famous v8 bugs.
I came across the `Math.expm1` bug.
In Javascript, `Math.expm1` is a method that returns `e^x - 1`.
Interestingly, `Math.expm1` is recommended over `Math.exp` when dealing with inputs very close to zero.
Based on the IEEE 754 convention, `f(+0) = +0` and `f(-0) = -0` for functions that behave like `x` near zero.
A very small negative number as input to `e^x-1` underflows to 0, thus it is noted as -0.
Javascript has both +0 and -0.
The bug was that V8 incorrectly assumed `Math.expm1` could not return -0 even though it could during runtime.

We can read more about the vulnerability explained in the original project-zero issue: https://project-zero.issues.chromium.org/issues/42450781

The bug actually existed in two locations: `typer.cc` and `operation-typer.cc`; the fix was split into two different commits.
The commits in question:
* No Fix: 408d89041e7a21f74b37294ebed59f88d357b9c1
* 1st Fix: 56f7dda67fdc9777719f71225494033f03aecc96
* 2nd Fix: c59c9c46b589deb2a41ba07cf87275921b8b2885
* CTF challenge base commit: dde25872f58951bb0148cf43d6a504ab2f280485

I should have done more reading on the bug and _tsuro's CTF challenge before setting up my environment.
I didn't realize that the CTF challenge had only reverted the second fix and set up my own environment with the commit before the first fix.
This caused me quite a lot of headaches later on when I started referencing other writeups; the words made sense but I wasn't able to reproduce anything.

## Setting up the Environment
This was a hacky way I got the correct versions of depot_tools to sync and build d8.
There were issues with python2 v python3 that I wasn't able to easily fix, so I ended up using a container with Ubuntu 18.
```
# depot_tools (current version just to fetch v8)
git clone https://chromium.googlesource.com/chromium/tools/depot_tools.git
export PATH=$HOME/depot_tools:$PATH
echo 'export PATH=$HOME/depot_tools:$PATH' >> ~/.bashrc


# get v8
fetch v8
cd v8


# checkout vulnerable commit
git checkout <commit_hash>
gclient sync -D


# start a container, mount checked out v8 repo
docker run -it --name v8build -v ~/v8lab:/v8lab ubuntu:18.04 bash

# setup the one-time setup container
apt-get install -y git curl python python-dev build-essential pkg-config lsb-release sudo file xz-utils ca-certificates

# get old 2018-era depot_tools (and gclient)
git clone https://chromium.googlesource.com/chromium/tools/depot_tools.git /opt/dt2018
cd /opt/dt2018 && git checkout "$(git rev-list -1 --before=2019-01-01 origin/main)"
export DEPOT_TOOLS_UPDATE=0
export PATH=/opt/dt2018:/usr/sbin:/usr/bin:/sbin:/bin
hash -r

# sync and build
git config --global --add safe.directory '*'
cd /v8lab/v8 && VULN=$(git rev-parse 56f7dda67fdc9777719f71225494033f03aecc96^) && cd /v8lab
gclient sync --revision v8@"$VULN" -D
cd v8
./build/install-build-deps.sh --no-chromeos-fonts
gn gen out/bin
ninja -C out/bin d8
```

I did my best to go through my `bash_history` to get the above instructions.
Before my next post, I'll rerun them in a clean VM and fix any issues.

In the next post, I'll summarize the write-ups I referenced, describe the mistakes I made, and line up next steps.





