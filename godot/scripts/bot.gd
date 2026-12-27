extends CharacterBody3D

const GRAVITY := 14.0
const EYE := 1.5

var target: CharacterBody3D
var smokes: Callable
var on_kill: Callable
var spawns: Array[Vector3] = []
var health := 100
var dead := 0.0
var cooldown := 1.0
var strafe := 1.0
var think := 0.0
var mesh: MeshInstance3D
var material := StandardMaterial3D.new()

func setup(body: MeshInstance3D, player: CharacterBody3D, points: Array[Vector3], smoke_source: Callable, killed: Callable) -> void:
	mesh = body
	target = player
	spawns = points
	smokes = smoke_source
	on_kill = killed
	material.albedo_color = Color(0.86, 0.28, 0.26)
	material.emission_enabled = true
	material.emission = Color(0.8, 0.2, 0.16)
	material.emission_energy_multiplier = 0.4
	body.material_override = material

func _physics_process(delta: float) -> void:
	if dead > 0.0:
		dead -= delta
		if dead <= 0.0:
			respawn()
		return
	if target == null or target.dead > 0.0:
		return
	var flat_target := Vector3(target.global_position.x, global_position.y, target.global_position.z)
	var to_target := flat_target - global_position
	var distance := to_target.length()
	var dir := to_target.normalized()
	var desired := Vector3.ZERO
	if distance > 16.0:
		desired = dir
	elif distance < 6.0:
		desired = -dir
	desired += dir.cross(Vector3.UP) * strafe * 0.6
	think -= delta
	if think <= 0.0:
		think = randf_range(0.7, 1.6)
		strafe = -strafe
	velocity.x = move_toward(velocity.x, desired.x * 3.0, 18.0 * delta)
	velocity.z = move_toward(velocity.z, desired.z * 3.0, 18.0 * delta)
	if not is_on_floor():
		velocity.y -= GRAVITY * delta
	move_and_slide()
	look_at(Vector3(flat_target.x, global_position.y, flat_target.z), Vector3.UP)
	cooldown -= delta
	if cooldown <= 0.0 and distance < 34.0 and visible():
		cooldown = randf_range(0.55, 1.1)
		fire(distance)

func visible() -> bool:
	var from := global_position + Vector3(0, EYE, 0)
	var to := target.camera.global_position
	var query := PhysicsRayQueryParameters3D.create(from, to)
	query.exclude = [get_rid()]
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	if hit.is_empty() or hit.collider != target:
		return false
	var clouds: Array = smokes.call()
	for cloud in clouds:
		if segment_hits_sphere(from, to, cloud.position, float(cloud.radius)):
			return false
	return true

func segment_hits_sphere(a: Vector3, b: Vector3, centre: Vector3, radius: float) -> bool:
	var ab := b - a
	var length_sq := ab.length_squared()
	if length_sq <= 0.0:
		return a.distance_to(centre) <= radius
	var t := clampf((centre - a).dot(ab) / length_sq, 0.0, 1.0)
	return a.lerp(b, t).distance_to(centre) <= radius

func fire(distance: float) -> void:
	var from := global_position + Vector3(0, EYE, 0)
	var aim := target.camera.global_position + Vector3(randf_range(-0.35, 0.35), randf_range(-0.3, 0.3), randf_range(-0.35, 0.35))
	var query := PhysicsRayQueryParameters3D.create(from, aim)
	query.exclude = [get_rid()]
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	if hit.is_empty() or hit.collider != target:
		return
	var falloff := clampf(1.4 - distance / 30.0, 0.45, 1.2)
	target.take_damage(int(randf_range(9.0, 15.0) * falloff))

func take_hit(damage: int, part: String) -> void:
	if dead > 0.0:
		return
	health -= damage
	material.emission_energy_multiplier = 4.0
	await get_tree().create_timer(0.08).timeout
	if is_instance_valid(self):
		material.emission_energy_multiplier = 0.4
	if health <= 0:
		dead = 1.6
		mesh.visible = false
		on_kill.call(part)

func respawn() -> void:
	global_position = (spawns.pick_random() if not spawns.is_empty() else Vector3(0, 0.1, -12)) + Vector3(0, 0.1, 0)
	velocity = Vector3.ZERO
	health = 100
	mesh.visible = true
