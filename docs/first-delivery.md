# How to count wood on delivery in a Godot 4 resource gathering system

In a village builder, a fox can carry two logs while the warehouse still has zero. If the build menu counts the logs at the tree, the player can spend materials that have yet to arrive. If the warehouse adds them again on delivery, one trip pays twice.

The fix is to track cargo and spendable inventory separately. Here is a one-trip example using [First Haul, the free sample of my Hazelhaul pack](https://junyoungkr.itch.io/hazelhaul-woodland-workers#demo). You can finish this tutorial with the free download.

[Watch the three delivery stages and run the browser demo](https://junyoungkr.github.io/hazelhaul-godot/#guide).

## Try it in a blank Godot 4 project

1. Extract First Haul. To see the finished forest scene first, import `First-Haul/Godot/project.godot` in Godot and press F5.
2. In a new project, copy the sample's `Godot/addons/hazelhaul` folder to `res://addons/hazelhaul`. Keep its directory structure. These are scenes and scripts. There is no plugin to enable.
3. Create a 2D scene with a `Node2D` root. Attach the following GDScript, save the scene and press F6. The depot in this minimal scene is an invisible drop-off point. Watch the Output panel.

```gdscript
extends Node2D

var worker = preload("res://addons/hazelhaul/fox.tscn").instantiate()
var tree = preload("res://addons/hazelhaul/wood.tscn").instantiate()
var depot = preload("res://addons/hazelhaul/depot.tscn").instantiate()

func _ready() -> void:
    tree.position = Vector2(112, 155)
    depot.position = Vector2(314, 141)
    worker.position = Vector2(302, 155)
    add_child(depot)
    add_child(tree)
    add_child(worker)
    worker.depot = depot
    worker.collected.connect(_on_collected)
    depot.delivered.connect(_on_delivered)
    worker.assign(tree, false)

func _on_collected(kind: String, units: int) -> void:
    print("Carrying %d %s | Stored %d" % [units, kind, depot.quantity(kind)])

func _on_delivered(kind: String, units: int, total: int) -> void:
    print("Delivered %d %s | Stored %d" % [units, kind, total])
```

## What to look for

```text
Carrying 2 wood | Stored 0
Delivered 2 wood | Stored 2
```

The final axe strike takes two units from the tree. The worker emits `collected` while the cargo is still in transit. Use that signal for a carried-load icon. The depot updates its inventory during the unloading animation and then emits `delivered`. The reported total already includes the load. Calling `deposit()` again in your callback would double-count it.

For a second test, set `tree.units_per_trip = 1` before `add_child(tree)`. The two lines should now show one log in transit, then one in storage. To run repeated trips until the tree is empty, change the last argument of `worker.assign(tree, false)` to `true`.

I checked this example in blank projects on macOS with Godot 4.4.1 and 4.8, using both v1.0.0 downloads. With the default two logs per trip and repeat enabled, six deliveries brought the total to 12.

## Where to go next

The free sample includes the fox, five eight-direction actions and a straight-line woodcutting example. For a wood-only prototype, that may be all you need.

The [full Hazelhaul · Woodland Workers pack](https://junyoungkr.itch.io/hazelhaul-woodland-workers) adds a raccoon, stone mining, berry picking, shared work sites, routing around fixed obstacles and a watermill you can build and repair. The example is single-player. It does not include save games, multiplayer or moving-obstacle avoidance.

Both editions allow use in your own commercial games under the included license. Keep reusable source files and assets private. See `LICENSE.txt` in the download for the full terms.
