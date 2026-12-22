---
title: Battle Blaster
summary: Tank action game in Unreal Engine 5.6 C++. Drive a tank, destroy enemy turrets that fire when you come into range, and advance through levels.
status: build-available
group: other
order: 9
stack: cpp
engine: { name: Unreal Engine, version: '5.6' }
badge: C++ · UE 5.6
languages: [C++]
tools: [Unreal Engine 5.6, Enhanced Input, Niagara, UMG]
platforms: [Windows]
tags: [C++, Enhanced Input, AI Turrets, Game Flow]
features:
  - Player tank pawn with Enhanced Input movement and turning, a spring-arm camera and camera shake
  - Enemy turrets that track the player and fire on a timer when the tank is within range
  - Shared C++ base pawn for turret rotation, firing and destruction
  - Projectile actor with projectile movement, a Niagara trail, hit damage and pitch-randomised sound
  - Reusable health component driven by Unreal's damage events
  - Game mode with a start countdown, enemy count, victory and game-over states, and an on-screen message widget
  - Game instance handling next level, restart level and restart game
implementation:
  - title: Class layout
    body: >-
      A base pawn holds what the tank and the turrets share: meshes, a projectile spawn point,
      turning the turret toward a target, firing and destruction. The tank adds input, the
      camera rig and movement; the turret adds a range check and a fire-rate timer.
  - title: Damage and game flow
    body: >-
      Projectiles apply damage on hit, a health component listens for damage events and reports
      deaths to the game mode, and the game mode counts remaining enemies to decide victory or
      game over before handing level changes to the game instance.
credits:
  - Built from a provided starter project (the repository README is titled "BattleBlasterStarterProject")
cover:
  src: ../../assets/projects/battle-blaster/itch-screenshot.jpg
  alt: 'Battle Blaster: the blue player tank in a tiled arena'
  caption: Screenshot from the game's itch.io page
  kind: gameplay
links:
  github: https://github.com/charandev0607/BattleBlaster
  itch: https://charan-dev0607.itch.io/battleblaster
related: [shooter-sam, dungeon-escape, obstacle-assault]
mediaWanted:
  - Gameplay clip of a turret fight and the victory screen
  - Confirm the starter project's source (course or template) for the credits line
---

A tank action game written in C++ in Unreal Engine 5.6. You drive a tank, aim its turret and
destroy enemy turrets that open fire once you're in range. Clearing every turret wins the level
and loads the next one.

It is published on itch.io as a Windows download.
