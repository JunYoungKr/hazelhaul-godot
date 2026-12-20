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
