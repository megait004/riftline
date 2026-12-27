extends Node3D

const MODEL := preload("res://scripts/model_util.gd")
const FLASH_TIME := 0.055

var player: CharacterBody3D
var gun: Node3D
var flash_light: OmniLight3D
var flash_mesh: MeshInstance3D
var kick := 0.0
var muzzle := 0.0
var walk := 0.0
var sway := Vector2.ZERO

func setup(owner: CharacterBody3D) -> void:
	player = owner
	gun = Node3D.new()
	gun.scale = Vector3.ONE * 0.82
	add_child(gun)
	box(gun, Vector3(0.058, 0.075, 0.34), Vector3(0, 0, -0.16), Color(0.2, 0.21, 0.24))
	box(gun, Vector3(0.05, 0.05, 0.16), Vector3(0, -0.005, 0.06), Color(0.17, 0.18, 0.2))
	box(gun, Vector3(0.052, 0.016, 0.2), Vector3(0, 0.048, -0.22), Color(0.14, 0.15, 0.17))
	box(gun, Vector3(0.014, 0.026, 0.014), Vector3(0, 0.07, -0.33), Color(0.05, 0.05, 0.06))
	box(gun, Vector3(0.02, 0.03, 0.02), Vector3(0, 0.07, -0.03), Color(0.05, 0.05, 0.06))
	box(gun, Vector3(0.042, 0.11, 0.07), Vector3(0, -0.075, -0.14), Color(0.14, 0.12, 0.1))
	var barrel := MeshInstance3D.new()
	var tube := CylinderMesh.new()
	tube.top_radius = 0.013
	tube.bottom_radius = 0.013
	tube.height = 0.3
	barrel.mesh = tube
	barrel.rotation_degrees = Vector3(90, 0, 0)
	barrel.position = Vector3(0, 0.012, -0.4)
	barrel.material_override = matte(Color(0.13, 0.14, 0.16))
	gun.add_child(barrel)
	box(gun, Vector3(0.075, 0.075, 0.13), Vector3(-0.01, -0.045, 0.09), Color(0.16, 0.14, 0.12))
	box(gun, Vector3(0.055, 0.055, 0.1), Vector3(-0.03, -0.09, -0.02), Color(0.35, 0.24, 0.2))
	box(gun, Vector3(0.06, 0.06, 0.09), Vector3(0.03, -0.09, -0.06), Color(0.35, 0.24, 0.2))
	flash_mesh = MeshInstance3D.new()
	var spark := SphereMesh.new()
	spark.radius = 0.045
	spark.height = 0.09
	flash_mesh.mesh = spark
	var glow := StandardMaterial3D.new()
	glow.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	glow.albedo_color = Color(1.0, 0.86, 0.45)
	glow.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	flash_mesh.material_override = glow
	flash_mesh.position = Vector3(0, 0.012, -0.55)
	flash_mesh.visible = false
	gun.add_child(flash_mesh)
	flash_light = OmniLight3D.new()
	flash_light.light_color = Color(1.0, 0.78, 0.42)
	flash_light.omni_range = 6.0
	flash_light.light_energy = 0.0
	flash_light.position = Vector3(0, 0.02, -0.5)
	gun.add_child(flash_light)
	var vandal := MODEL.fit("res://assets/models/gaia_vandal_red.glb", 0.62, 0)
	vandal.rotation_degrees = Vector3(0.0, -90.0, -25.0)
	vandal.position += Vector3(0.03, 0.0, -0.18)
	gun.add_child(vandal)
	for child in gun.get_children():
		if child is MeshInstance3D and child != flash_mesh:
			child.visible = false

func box(parent: Node3D, size: Vector3, at: Vector3, colour: Color) -> void:
	var mesh := MeshInstance3D.new()
	var cube := BoxMesh.new()
	cube.size = size
	mesh.mesh = cube
	mesh.position = at
	mesh.material_override = matte(colour)
	parent.add_child(mesh)

func matte(colour: Color) -> StandardMaterial3D:
	var material := StandardMaterial3D.new()
	material.albedo_color = colour
	material.roughness = 0.55
	return material

func shoot() -> void:
	kick = minf(1.6, kick + 1.0)
	muzzle = FLASH_TIME

func _process(delta: float) -> void:
	if player == null:
		return
	kick = maxf(0.0, kick - delta * 9.0)
	muzzle = maxf(0.0, muzzle - delta)
	walk += player.velocity.length() * delta * 1.6
	var ads: float = player.ads
	sway = sway.lerp(player.sway, 1.0 - exp(-delta * 14.0))
	var bob := sin(walk) * 0.009 * (1.0 - ads)
	var side := cos(walk * 0.5) * 0.006 * (1.0 - ads)
	var hip := Vector3(0.19, -0.17, -0.44)
	var aimed := Vector3(0.0, -0.055, -0.34)
	var pose := hip.lerp(aimed, ads)
	pose += Vector3(side, bob, kick * 0.025)
	pose.x += sway.x * 0.02
	pose.y += sway.y * 0.02
	gun.position = gun.position.lerp(pose, 1.0 - exp(-delta * 26.0))
	var rotation_target := Vector3(kick * -0.16 + sway.y * 0.6, sway.x * 0.9 - 0.02 * (1.0 - ads), 0.0)
	gun.rotation = gun.rotation.lerp(rotation_target, 1.0 - exp(-delta * 22.0))
	flash_mesh.visible = muzzle > 0.0
	flash_light.light_energy = 6.0 * (muzzle / FLASH_TIME)
	if flash_mesh.visible:
		flash_mesh.rotation.z = randf() * TAU
