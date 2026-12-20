# Worker and depot integration in Godot 4

[Overview](../README.md) · [One-trip script](../examples/first_delivery.gd) · [Free sample](https://junyoungkr.itch.io/hazelhaul-woodland-workers#demo)

## Connect a worker to a tree

Use the add-on from one edition at a time. Copy its folder into `res://addons/hazelhaul` and keep the filenames intact. Back up local changes before replacing a sample. The two editions share resource paths.

| Resource | Purpose |
| --- | --- |
| `fox.tscn` | Rowan, a worker who accepts a job and delivers to a depot |
| `wood.tscn` | A finite source of wood with work positions, capacity and regrowth |
| `depot.tscn` | A stock counter with drop-off positions and no visible building |
| `lodge.tscn` | A visible depot in the full edition |
| `raccoon.tscn`, `stone.tscn`, `berries.tscn` | Additional worker and sources in the full edition |

Add the worker, tree and depot to the scene tree. Set `worker.depot = depot`. Call `worker.assign(tree, false)` for one trip or `worker.assign(tree, true)` to keep returning until the site is empty. [Run the complete example](first-delivery.md).

## Which signal drives each display?

| Signal | Moment | Useful for |
| --- | --- | --- |
| `worker.collected(kind, units)` | Last successful strike at the site | Cargo indicator |
| `depot.delivered(kind, amount, new_total)` | Stock has increased | Delivery popup and total |
| `worker.unloaded(kind, units)` | The depot has accepted the load | Clear the worker's cargo display |
| `depot.inventory_changed(snapshot)` | Inventory changes, including spending | Refresh a construction menu |
| `tree.replenished` | Resource is available again | Offer another job |

Treat the depot as the source of truth for construction costs. Check `depot.quantity("wood")` for one balance or `depot.snapshot()` for a copy. A delivery callback should never add the reported amount a second time.

## Adjust a trip

Set source properties before `add_child(tree)`. Set `tree.units_per_trip = 1` for a one-log trip. Change `tree.capacity` to alter the initial stock and `tree.strikes` to adjust hits per trip. A zero `tree.regrow_seconds` leaves an empty site waiting for `tree.refill()`.

Call `worker.stop_after_delivery()` when you want to keep the current cargo. Issue a new order after the current signal callback has finished. For a job queued from a callback, use a deferred call to avoid changing state mid-event.

## Integrating the full edition

- Enable the optional grid navigator for fixed obstacles. Keep access points reachable and rebuild the grid when obstacles change. It has no dynamic crowd avoidance.
- Set `mill.inventory` to the depot holding your resources. The example waits for materials before dispatching a worker. In your own logic, check whether the order was accepted.
- Each worker sheet has eight direction rows and eight frame columns. Use 64 × 64 cells with a foot pivot at (32, 44), nearest filtering and integer scaling. Row order is S, SW, W, NW, N, NE, E, SE.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Cannot preload a scene | Confirm the path starts with `res://addons/hazelhaul/`, then let the editor import the textures. |
| No building in the minimal test | The basic depot is intentionally invisible. Press F5 in the supplied project to see the decorated scene. |
| No second delivery | The tutorial uses `false` for a single trip. Use `true` and a source with stock remaining. |
| Inventory jumps by four | Check whether a callback is adding the same load after the depot has already accepted it. |

For a reproducible issue, include the Godot version, OS, edition and steps. Keep private projects and pack files out of public reports.
