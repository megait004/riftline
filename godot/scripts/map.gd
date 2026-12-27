extends Node3D

const SPAWNS := [
	Vector3(0, 0.1, 22),
	Vector3(-6, 0.1, 22),
	Vector3(6, 0.1, 22),
	Vector3(0, 0.1, -22),
	Vector3(-7, 0.1, -22),
	Vector3(7, 0.1, -22),
]

func build() -> Array[Vector3]:
	ground()
	walls()
	mid()
	containers()
	return SPAWNS

func solid(size: Vector3, at: Vector3, colour: Color, rotation_degrees := Vector3.ZERO, parent: Node3D = self) -> StaticBody3D:
	var body := StaticBody3D.new()
	var mesh := MeshInstance3D.new()
	var cube := BoxMesh.new()
	cube.size = size
	mesh.mesh = cube
	var material := StandardMaterial3D.new()
	material.albedo_color = colour
	material.roughness = 0.7
	mesh.material_override = material
	body.add_child(mesh)
	var shape := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = size
	shape.shape = box
	body.add_child(shape)
	body.position = at
	body.rotation_degrees = rotation_degrees
	parent.add_child(body)
	return body

func ground() -> void:
	solid(Vector3(64, 1, 64), Vector3(0, -0.5, 0), Color(0.52, 0.53, 0.5))
	solid(Vector3(20, 0.2, 6), Vector3(0, 0.1, 10), Color(0.46, 0.48, 0.46))
	solid(Vector3(20, 0.2, 6), Vector3(0, 0.1, -10), Color(0.46, 0.48, 0.46))

func walls() -> void:
	var cream := Color(0.78, 0.72, 0.58)
	var teal := Color(0.16, 0.35, 0.38)
	for side in [-1.0, 1.0]:
		solid(Vector3(1, 7, 60), Vector3(side * 20.0, 3.5, 0), cream)
		solid(Vector3(0.4, 3, 60), Vector3(side * 20.5, 1.5, 0), teal)
	solid(Vector3(40, 7, 1), Vector3(0, 3.5, 26), cream)
	solid(Vector3(40, 7, 1), Vector3(0, 3.5, -26), cream)

func mid() -> void:
	var cream := Color(0.8, 0.74, 0.6)
	var teal := Color(0.15, 0.34, 0.37)
	solid(Vector3(12, 6, 1.2), Vector3(-14, 3, 0), cream)
	solid(Vector3(12, 6, 1.2), Vector3(14, 3, 0), cream)
	solid(Vector3(18, 2.4, 1.2), Vector3(0, 5.0, 0), cream)
	solid(Vector3(18, 0.5, 1.4), Vector3(0, 6.6, 0), teal)
	for side in [-1.0, 1.0]:
		solid(Vector3(1.2, 4.6, 1.2), Vector3(0, 2.3, side * 0.0 + 0.0) + Vector3(side * 9.6, 0, 0), teal)

func containers() -> void:
	var spots := [
		[Vector3(-12, 1.1, 12), 0.0],
		[Vector3(-12.4, 1.1, 8), 12.0],
		[Vector3(12, 1.1, 12), 0.0],
		[Vector3(12.6, 1.1, 8.4), -8.0],
		[Vector3(-11, 1.1, -12), 90.0],
		[Vector3(11, 1.1, -12), 90.0],
		[Vector3(0, 1.1, -18), 0.0],
	]
	var colours := [
		Color(0.16, 0.24, 0.28),
		Color(0.32, 0.19, 0.18),
		Color(0.2, 0.3, 0.26),
	]
	for index in spots.size():
		var spot: Array = spots[index]
		var body := solid(Vector3(2.4, 2.2, 5.4), spot[0], colours[index % colours.size()], Vector3(0, float(spot[1]), 0))
		var label := Label3D.new()
		label.text = "RFT 07"
		label.font_size = 64
		label.pixel_size = 0.004
		label.modulate = Color(0.85, 0.85, 0.8)
		label.position = Vector3(0, 0.2, 2.72)
		body.add_child(label)
