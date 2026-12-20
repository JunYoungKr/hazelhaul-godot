![Hazelhaul · Woodland Workers](docs/media/hazelhaul.png)

# Godot 4 resource gathering and hauling

[한국어](README.ko.md) · [Interactive guide](https://junyoungkr.github.io/hazelhaul-godot/) · [Play in browser](https://junyoungkr.github.io/hazelhaul-godot/play/) · [Download free sample](https://junyoungkr.itch.io/hazelhaul-woodland-workers#demo) · [First delivery tutorial](docs/first-delivery.md) · [Worker and depot guide](docs/integration.md)

**Hazelhaul · Woodland Workers** is a 2D pixel art pack with editable Godot 4 scenes and GDScript for village builders, colony sims and resource management games. A worker follows an order to a resource site, picks up a load and delivers it to a depot. The warehouse counts the load on the unloading frame.

![Godot gameplay in the full example. Rowan and Pip gather materials by a lodge and watermill.](docs/media/woodland-workers.gif)

*The full example in Godot. The free scene focuses on one fox and one tree.*

## Run a first delivery

1. Download **First Haul** under [Download demo on itch.io](https://junyoungkr.itch.io/hazelhaul-woodland-workers#demo). Extract it to a new folder.
2. Import `First-Haul/Godot/project.godot` in the Godot 4 Project Manager. Press **F5** after the import. Select a motion to inspect all eight directions.
3. To use a blank project instead, copy the sample's `Godot/addons/hazelhaul` to `res://addons/hazelhaul`. Attach [first_delivery.gd](examples/first_delivery.gd) to a new `Node2D` scene, save and press **F6**. The depot in this minimal example is an invisible point.

Watch the two events in the Output panel.

```text
Carrying 2 wood | Stored 0
Delivered 2 wood | Stored 2
```

`worker.collected` reports cargo at the tree. `depot.delivered` already includes the new stock. Calling `deposit()` from both handlers would count a load more than once. [Read the working example](docs/first-delivery.md).

## Which edition do I need?

| Feature | First Haul · Free | Woodland Workers · Full |
| --- | --- | --- |
| Worker art | Rowan the fox, 5 actions | Rowan and Pip the raccoon, 11 actions each |
| Animation | 8 directions, 5 PNG sheets | 8 directions, 22 PNG sheets and two layered Aseprite files |
| Resource loop | Chop, carry and unload wood | Wood, stone and berries, shared sites and automatic orders |
| Navigation | Straight paths | Optional routes around fixed obstacles |
| Construction | — | Watermill construction and repair |
| Extras | Silent example | 9 sound effects, offline palette editor, 40 props |
| Use in your own commercial game | Yes, subject to the pack license | Yes, subject to the pack license |

[See both downloads on itch.io](https://junyoungkr.itch.io/hazelhaul-woodland-workers). This repository contains the playable First Haul web build, documentation, a [technical reference](https://junyoungkr.github.io/hazelhaul-godot/reference.json) and a small example script. Install the matching add-on from the download before running the script.

## Compatibility

- Pack v1.0.0 was tested on macOS using Godot 4.4.1, 4.5.2, 4.6.3, 4.7.2 and 4.8 with the Compatibility renderer. The standalone example above was checked on 4.4.1 and 4.8 in both editions.
- The scenes require no plugin activation. PNG and JSON files can be used in other engines with your own gameplay code.
- Single-player example. No networking, save system, moving obstacle avoidance or terrain autotiles. The watermill demonstrates construction and repair.
- The game UI is English. The download guides and the full pack’s Wardrobe tool support English and Korean.

## Usage and support

The [pack license](PACK-LICENSE.txt) covers files obtained with each edition. You may modify them and ship your own playable games. Keep reusable files private. Credit is optional. This documentation repository does not grant a separate open-source license for the pack.

[Report a reproducible issue](https://github.com/JunYoungKr/hazelhaul-godot/issues) with your Godot version, OS, edition and a short description. Omit private files, paid assets and account details.

Made by JunYoungKr with AI assistance for drawing and sound synthesis code, gameplay scripts, tools, tests and documentation.
