---
title: Shooter Sam
summary: Third-person action shooter with a custom C++ character, gun and health/combat system, and Behavior Tree enemy AI.
status: build-available
group: main
order: 2
stack: cpp
engine: { name: Unreal Engine, version: '5.6' }
badge: C++ · UE 5.6
languages: [C++]
tools: [Unreal Engine 5.6, Behavior Trees]
platforms: [Windows]
tags: [C++, Behavior Trees, Enemy AI, HUD]
features:
  - Custom C++ character, gun and health/combat system
  - Enemy AI built on custom Behavior Tree services and tasks
  - AI tracks the player, detects line of sight and shoots
cover:
  src: ../../assets/projects/shooter-sam/itch-screenshot.jpg
  alt: "Shooter Sam: an armoured player character running down a sci-fi corridor, health bar at the top left"
  caption: Screenshot from the game's itch.io page
  kind: gameplay
links:
  github: https://github.com/charandev0607/ShooterSam
  itch: https://charan-dev0607.itch.io/shootersam
related: [sword-combat, dungeon-escape, mars-marine]
mediaWanted:
  - Short combat clip showing the AI using line of sight
---

A third-person action shooter. The character, gun and health/combat systems are written in C++,
and the enemies use custom Behavior Tree services and tasks to track the player, detect line of
sight and shoot.
