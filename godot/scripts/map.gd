extends Node3D

const HARBOR := preload("res://assets/harbor.glb")

const SPAWNS := [
	Vector3(0, 0.1, 17.5),
	Vector3(-6, 0.1, 17.5),
	Vector3(6, 0.1, 17.5),
	Vector3(0, 0.1, -17.5),
	Vector3(-7, 0.1, -17.5),
	Vector3(7, 0.1, -17.5),
]

func build() -> Array:
	var model: Node3D = HARBOR.instantiate()
	model.name = "Harbor"
	add_child(model)
	var meshes := model.find_children("*", "MeshInstance3D", true, false)
	for child in meshes:
		(child as MeshInstance3D).create_trimesh_collision()
	return SPAWNS
