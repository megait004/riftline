extends CharacterBody3D

signal stats(ammo: int, reserve: int, shots: int, hits: int)
signal health_changed(hp: int)
signal died

const SENS := 0.0022
const SPEED := 5.4
const CROUCH_SPEED := 2.6
const JUMP_SPEED := 5.2
const GRAVITY := 14.0
const EYE := 1.63
const CROUCH_EYE := 1.12
const DEG := PI / 180.0
const VIEWMODEL := preload("res://scripts/viewmodel.gd")

var weapon: Dictionary
var camera: Camera3D
var view: Node3D
var pitch := 0.0
var recoil_pitch := 0.0
var recoil_yaw := 0.0
var yaw_sign := 1.0
var shot_index := 0
var last_shot := -10.0
var last_release := -10.0
var ads := 0.0
var ammo := 25
var reserve := 75
var shots := 0
var hits := 0
var reloading := 0.0
var flash := 0.0
var sway := Vector2.ZERO
var hp := 100
var dead := 0.0
var kills := 0
var deaths := 0
var knives := 0
var spawns: Array = []
var cooldowns := {KEY_Q: 0.0, KEY_E: 0.0, KEY_C: 0.0, KEY_X: 0.0}
var smokes: Array = []

func setup(data: Dictionary, points: Array) -> void:
	weapon = data
	spawns = points
	ammo = int(weapon.magazine)
	reserve = int(weapon.reserve)

func _ready() -> void:
	var capsule := CapsuleShape3D.new()
	capsule.radius = 0.35
	capsule.height = 1.75
	var shape := CollisionShape3D.new()
	shape.shape = capsule
	shape.position.y = 0.88
	add_child(shape)
	camera = Camera3D.new()
	camera.position.y = EYE
	camera.fov = 75.0
	camera.near = 0.02
	add_child(camera)
	view = VIEWMODEL.new()
	view.call("setup", self)
	camera.add_child(view)
	Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseMotion and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		# The pointer warp that happens on capture is a single huge delta; drop it.
		if event.relative.length() > 140.0:
			return
		rotate_y(-event.relative.x * SENS)
		pitch = clampf(pitch - event.relative.y * SENS, -1.55, 1.55)
		sway = (sway + Vector2(event.relative.x, event.relative.y) * SENS).limit_length(0.05)
	if event is InputEventKey and event.pressed and event.keycode == KEY_ESCAPE:
		Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	if event is InputEventKey and event.pressed and event.keycode in cooldowns:
		use_ability(event.keycode)

func _physics_process(delta: float) -> void:
	if dead > 0.0:
		return
	var dir := Vector3.ZERO
	if Input.is_key_pressed(KEY_W):
		dir.z -= 1.0
	if Input.is_key_pressed(KEY_S):
		dir.z += 1.0
	if Input.is_key_pressed(KEY_A):
		dir.x -= 1.0
	if Input.is_key_pressed(KEY_D):
		dir.x += 1.0
	dir = dir.normalized().rotated(Vector3.UP, rotation.y)
	var crouch := Input.is_key_pressed(KEY_CTRL)
	var speed := CROUCH_SPEED if crouch else SPEED
	if not is_on_floor():
		velocity.y -= GRAVITY * delta
	elif Input.is_key_pressed(KEY_SPACE):
		velocity.y = JUMP_SPEED
	velocity.x = move_toward(velocity.x, dir.x * speed, 40.0 * delta)
	velocity.z = move_toward(velocity.z, dir.z * speed, 40.0 * delta)
	move_and_slide()
	var eye := CROUCH_EYE if crouch else EYE
	camera.position.y = lerpf(camera.position.y, eye, 12.0 * delta)

func _process(delta: float) -> void:
	if dead > 0.0:
		dead -= delta
		if dead <= 0.0:
			respawn()
		return
	for key in cooldowns.keys():
		cooldowns[key] = maxf(0.0, cooldowns[key] - delta)
	sway = sway.lerp(Vector2.ZERO, 1.0 - exp(-delta * 6.0))
	var now := Time.get_ticks_msec() / 1000.0
	var decay := exp(-delta / float(weapon.recoveryTau))
	recoil_pitch *= decay
	recoil_yaw *= decay
	flash = maxf(0.0, flash - delta)
	ads = move_toward(ads, 1.0 if Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT) else 0.0, delta / 0.15)
	camera.rotation.x = pitch + recoil_pitch
	camera.rotation.y = recoil_yaw
	camera.fov = lerpf(75.0, 75.0 / float(weapon.ads.zoom), ads)
	if reloading > 0.0:
		reloading = maxf(0.0, reloading - delta)
		if reloading == 0.0:
			var need: int = int(weapon.magazine) - ammo
			var taken: int = mini(need, reserve)
			ammo += taken
			reserve -= taken
			stats.emit(ammo, reserve, shots, hits)
	var firing := Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)
	if firing:
		try_fire(now)
	elif now - last_release > 0.2:
		shot_index = 0
		last_release = now
	if Input.is_key_pressed(KEY_R) and reloading == 0.0 and ammo < int(weapon.magazine) and reserve > 0:
		reloading = float(weapon.reloadSeconds)

func try_fire(now: float) -> void:
	var rate: float = float(weapon.fireRate) * (2.0 if knives > 0 else 1.0)
	var interval := 1.0 / rate / lerpf(1.0, float(weapon.ads.rate), ads)
	if now - last_shot < interval or reloading > 0.0:
		return
	if knives <= 0 and ammo <= 0:
		return
	last_shot = now
	last_release = now
	if knives > 0:
		knives -= 1
	else:
		ammo -= 1
	shots += 1
	impulse()
	strike()
	view.call("shoot")
	stats.emit(ammo, reserve, shots, hits)

func impulse() -> void:
	var i := shot_index
	if i == 0:
		yaw_sign = 1.0
	elif i >= int(weapon.protectedShots):
		var per_shot := float(weapon.switchChance) / maxf(1.0, float(weapon.switchTime) * float(weapon.fireRate))
		if randf() < per_shot:
			yaw_sign = -yaw_sign
	var scale := 0.35 if knives > 0 else 1.0
	var pitch_mult := lerpf(1.0, float(weapon.ads.pitch), ads) * scale
	var yaw_mult := lerpf(1.0, float(weapon.ads.yaw), ads) * scale
	recoil_pitch += (sample(weapon.pitchCurve, i + 1) - sample(weapon.pitchCurve, i)) * pitch_mult * DEG
	recoil_yaw += (sample(weapon.yawCurve, i + 1) - sample(weapon.yawCurve, i)) * yaw_mult * DEG * yaw_sign
	flash = 0.06
	shot_index = mini(shot_index + 1, 24)

func strike() -> void:
	var from := camera.global_position
	var to := from - camera.global_transform.basis.z * 140.0
	var query := PhysicsRayQueryParameters3D.create(from, to)
	query.exclude = [get_rid()]
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	if hit.is_empty() or not hit.collider.has_method("take_hit"):
		return
	var local: float = hit.position.y - hit.collider.global_position.y
	var part := "body"
	if local > 1.45:
		part = "head"
	elif local < 0.85:
		part = "legs"
	hits += 1
	var damage: int = 150 if knives > 0 else int(weapon.damage[part])
	hit.collider.take_hit(damage, part)

func use_ability(key: int) -> void:
	if dead > 0.0 or cooldowns[key] > 0.0:
		return
	match key:
		KEY_Q:
			velocity.y = 7.0
			cooldowns[key] = 7.0
		KEY_E:
			var forward := -global_transform.basis.z
			velocity += forward * 16.0
			cooldowns[key] = 8.0
		KEY_C:
			var cloud := {
				"position": camera.global_position - camera.global_transform.basis.z * 9.0,
				"radius": 2.6,
				"life": 6.0,
			}
			smokes.append(cloud)
			cooldowns[key] = 12.0
		KEY_X:
			knives = 8
			cooldowns[key] = 20.0

func take_damage(amount: int) -> void:
	if dead > 0.0:
		return
	hp = maxi(0, hp - amount)
	flash = 0.08
	health_changed.emit(hp)
	if hp == 0:
		dead = 1.5
		deaths += 1
		input_locked()
		died.emit()

func input_locked() -> void:
	velocity = Vector3.ZERO
	recoil_pitch = 0.0
	recoil_yaw = 0.0

func respawn() -> void:
	var point: Vector3 = spawns.pick_random() if not spawns.is_empty() else Vector3(0, 0.1, 16)
	global_position = point + Vector3(0, 0.1, 0)
	velocity = Vector3.ZERO
	hp = 100
	dead = 0.0
	ammo = int(weapon.magazine)
	reserve = int(weapon.reserve)
	knives = 0
	health_changed.emit(hp)
	stats.emit(ammo, reserve, shots, hits)

static func sample(curve: Array, t: float) -> float:
	if curve.is_empty():
		return 0.0
	if t <= float(curve[0][0]):
		return float(curve[0][1])
	for index in range(1, curve.size()):
		var next: Array = curve[index]
		if t <= float(next[0]):
			var prev: Array = curve[index - 1]
			var span := float(next[0]) - float(prev[0])
			var k := (t - float(prev[0])) / span if span > 0.0 else 0.0
			return lerpf(float(prev[1]), float(next[1]), k)
	return float(curve[-1][1])
