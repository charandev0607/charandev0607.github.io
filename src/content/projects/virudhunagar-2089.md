---
title: Virudhunagar 2089
summary: A sci-fi action RPG set in a 3D recreation of the real town of Virudhunagar, Tamil Nadu, built from OpenStreetMap and satellite elevation data.
status: vertical-slice
statusNote: Playable vertical slice of the mission "Static on the Line".
group: main
order: 1
featured: true
stack: cpp
engine: { name: Unreal Engine, version: '5.7' }
badge: C++ · UE 5.7
languages: [C++]
tools: [Unreal Engine 5.7, OpenStreetMap, Copernicus DEM, SRTM]
tags: [C++, World Building, GIS Data, AI, UI/HUD, Open World]
features:
  - 'Playable vertical slice: the full mission "Static on the Line"'
  - Branching dialogue, shop, inventory, XP, levelling and augments
  - Drivable vehicle with crash damage, a minimap and an objective HUD
  - Enemy AI encounters on a runtime navmesh, pistol and melee combat
  - Save/load, checkpoints, respawn and a day/night switch
cover:
  legacySrc: /images/vn_night.jpg
  alt: 'Virudhunagar 2089: player at the temple junction at night'
  kind: gameplay
gallery:
  - legacySrc: /images/vn_town.jpg
    alt: Whole-town view generated from map data
    caption: Whole town built from OpenStreetMap + elevation data
    kind: environment
  - legacySrc: /images/vn_dialogue.jpg
    alt: Dialogue with an NPC
    caption: Branching dialogue with mission NPCs
  - legacySrc: /images/vn_vehicle.jpg
    alt: Vehicle with HUD and minimap
    caption: Driving, minimap and objective HUD
related: [sword-combat, shooter-sam, dont-look-back]
mediaWanted:
  - Gameplay clip of driving through town and an AI encounter
  - Before/after of the GIS import (raw OSM data vs the generated town)
---

The town's roads, railway, buildings, landmarks and terrain were generated from OpenStreetMap
and satellite elevation data (Copernicus DEM / SRTM), so the game world follows the real
geography of my hometown.

It combines real geographic data with game design to turn Virudhunagar into a playable world.
