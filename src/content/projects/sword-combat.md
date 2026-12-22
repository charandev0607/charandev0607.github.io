---
title: Sword Combat — Unreal Engine 5.7
workingTitle: true
summary: A third-person, souls-like sword-combat vertical slice in Unreal Engine 5.7. Combat, evasion and boss-AI systems are built as C++ components with AI assistance from Claude Code, then play-tested and tuned in the editor.
status: in-development
statusNote: In development. No public build is available yet, and this is not a released game.
group: main
order: 0
featured: true
stack: cpp
engine: { name: Unreal Engine, version: '5.7' }
badge: C++ · UE 5.7
languages: [C++, Python (editor scripting)]
tools: [Unreal Engine 5.7, Claude Code, StateTree, EQS, Control Rig, Enhanced Input, UMG, Mixamo]
platforms: [Windows PC]
tags: [C++, AI-assisted, Melee Combat, Boss AI, StateTree, Animation, Data-driven]

highlights: [Combo & charge attacks, Parry & perfect parry, Dodge & stamina, Lock-on targeting, Hit reactions & poise, Boss AI (StateTree)]
features:
  - Light combo string with a 0.4 s input buffer, and a hold-to-charge heavy attack
  - Swept multi-point blade traces during hit windows, one hit per target per window, with hit-stop and knockback
  - Directional dodges and a quickstep with stamina cost and invulnerability windows; a dodge can cancel an attack
  - Parry with a 0.25 s deflect window and a 0.10 s perfect window, refused while attacking, dodging or healing
  - Direction- and damage-based hit reactions that escalate on repeated hits
  - Lock-on with target switching on mouse wheel or right stick
  - Stamina, heal charges, sprint and a code-built HUD (stamina bar, heal pips, lock-on marker)
  - Two sword grips managed by a dedicated grip component
  - Keyboard and gamepad layouts (PlayStation and Xbox button names)
  - A boss enemy, Protector Nemesis, with a poise/stagger meter, StateTree attack tasks, spacing and circling movement, and a decision component

aiAssisted: true
process:
  - title: AI-assisted development
    body: >-
      The C++ gameplay code and editor automation are written with Claude Code, Anthropic's AI
      coding agent, working inside rules set in the project's CLAUDE.md: Epic's coding standard,
      gameplay values in data assets rather than code, new systems as components instead of edits
      to the combo system, and no Tick where it isn't needed. Claude Code can also drive the open
      editor through Python remote execution.
  - title: Direction and approval
    body: >-
      Each new feature starts as a short plan that I approve before implementation, and animation
      changes to combat need my explicit approval. I set the priorities: no boss work until the
      sword combat looked convincing. Some design calls are recorded as mine, for example keeping
      the template's enemy evade until the decision system replaces it.
  - title: Play-testing and validation
    body: >-
      After each code change the project is built and I'm told what to test in Play-in-Editor.
      Changes are approved or rejected after manual play tests and visual inspection, and the
      boss's first fight was played by me. There are no automated tests yet.

implementation:
  - title: Component architecture
    body: >-
      ASwordCombatCharacter extends the template combat character and adds behaviour as
      components: UMeleeCombatComponent for all attack logic, plus Stamina, Dodge, LockOn,
      Parry, HitReaction, Heal and WeaponGrip components. Components talk through delegates and
      the template's ICombatDamageable / ICombatAttacker interfaces, so new systems are added
      without modifying the melee combo code.
  - title: Data-driven combat
    body: >-
      Gameplay values live in data assets, not code: UMeleeWeaponDefinition (mesh parts, attach
      socket and offset, blade points, light combo, heavy attack), UMeleeAttackDefinition (montage,
      section, play rate, hit and combo windows, damage, knockback, hit-stop, trace source) and
      UDodgeDefinition (montage, timing, root-motion scale, stamina cost, i-frame window).
  - title: Hit detection
    body: >-
      During an attack's hit window the weapon sweeps several blade points every frame, so fast
      swings don't tunnel through targets. Hit and combo windows can come from notify states,
      point notifies or plain timings, chosen per attack, which let placeholder montages and final
      animations share the same code path.
  - title: Boss AI
    body: >-
      AProtectorNemesisEnemy builds on the template StateTree enemy. A custom StateTree task plays
      light strings and heavy attacks through the same melee component as the player. An
      event-driven movement component keeps spacing, circles and backs off, and a decision
      component reads only observable player state (distance, movement, the player's montage,
      healing, stagger) after a short reaction delay, never the player's input. A reusable poise
      component handles stagger breaks without ticking.
  - title: Animation pipeline
    body: >-
      Mixamo source clips are retargeted to the UE mannequin and wrapped in montages. Problem
      clips are fixed on duplicates (the originals stay untouched), and a custom Control Rig unit
      drives cape motion.

challenges:
  - title: Combo checks skipped during hit-stop
    body: >-
      The template's point CheckCombo notify was skipped whenever hit-stop overlapped it, which
      dropped buffered inputs. Attacks were moved to timed combo windows, which can't be skipped.
  - title: The sword went into the floor during the forward roll
    body: >-
      The source roll animation drove the blade into the ground. A "sword-safe" duplicate solves
      right-arm offsets per frame and smooths them. In the documented test the lowest sword vertex
      stays 7.7 cm above the floor in the animation and 13.3 cm in play.
  - title: Enemy sliding in its idle pose
    body: >-
      AI path following set velocity directly with zero acceleration, so the animation blueprint
      never left idle. Enabling acceleration for path following fixed walk and run playback.
  - title: Ragdoll blend dragging the sword arm
    body: >-
      The template's partial-ragdoll flinch stayed blended in until the next landing and pulled
      the sword arm down in later animations. Reaction montages now reset the physics blend weight.
  - title: Finger curl after retargeting
    body: >-
      Mapping the metacarpal chains when retargeting Mixamo clips made the fingers double-curl.
      Leaving those chains unmapped fixed the grip.

knownLimitations:
  - No riposte after a parry yet (a hook exists for one)
  - The heal uses a placeholder animation
  - Walk and jog still use template clips
  - Verification is done in play-in-editor; there are no automated tests

credits:
  - Built on Epic Games' Third Person C++ template and its Combat variant
  - UE mannequins (Quinn, Manny) for animation testing
  - Sword mesh from Fab; animation source clips from Mixamo and Fab sword animation packs

cover:
  src: ../../assets/projects/sword-combat/lock-on-view.png
  alt: Grey-box test arena in Unreal Engine with the mannequin holding a sword, viewed from the third-person combat camera
  caption: Lock-on camera in the grey-box test arena
  kind: dev-capture
gallery:
  - src: ../../assets/projects/sword-combat/forward-roll.png
    alt: The mannequin mid forward-roll beside a training dummy in the grey-box arena
    caption: Forward roll, captured during dodge testing
    kind: dev-capture
  - src: ../../assets/projects/sword-combat/sword-safe-roll.png
    alt: Three-quarter view of the mannequin rolling with the sword held clear of the floor
    caption: The sword-safe roll, with the blade kept above the floor
    kind: dev-capture
  - src: ../../assets/projects/sword-combat/hud-lock-on-stamina.png
    alt: Close-up of the diamond lock-on marker on a mannequin's torso next to the stamina bar
    caption: Lock-on marker and stamina bar, both built in C++
    kind: ui

pendingMedia:
  - label: Boss-arena gameplay
    spec: 10–20 s clip, 1920×1080, 60 fps. Heroine vs Protector Nemesis in the Choir Wood arena.
    kind: video
  - label: Boss-arena hero still
    spec: 1920×1080 in-game screenshot with final lighting and the HUD hidden.
    kind: still

related: [shooter-sam, dungeon-escape, virudhunagar-2089]

mediaWanted:
  - 'Hero still: heroine vs Protector Nemesis in the Choir Wood arena (final lighting, 1920×1080)'
  - 'Gameplay clip, 10–20 s: light combo → parry → dodge → heavy against the boss'
  - 'Short clip of lock-on target switching'
  - 'Screenshot of a C++ component header or StateTree graph for the implementation section'
---

A single-player sword-combat vertical slice built in Unreal Engine 5.7. The goal is responsive,
readable third-person melee: committed attacks, evasion that costs stamina, a parry with a tight
timing window, and a boss that reacts to what the player is visibly doing.

The game's own code lives in a dedicated `Melee` module. Epic's Third Person template and its
Combat variant provide the base character, camera, health and enemy AI scaffolding, and the
combat systems are layered on top as C++ components configured through data assets.

The images on this page are development captures from the grey-box test arena. Gameplay footage
from the boss arena is coming.
