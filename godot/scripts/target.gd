extends StaticBody3D

var hp := 100
var flash := 0.0
var respawn := 0.0
var mesh: MeshInstance3D
var material := StandardMaterial3D.new()

func setup(m: MeshInstance3D) -> void:
	mesh = m
	material.albedo_color = Color(0.85, 0.2, 0.22)
	material.emission_enabled = true
	material.emission = Color(0.9, 0.25, 0.2)
	m.material_override = material

func take_hit(damage: int, part: String) -> void:
	if respawn > 0.0:
		return
	hp -= damage
	flash = 0.12
	if hp <= 0:
		respawn = 0.7
		mesh.visible = false
	get_parent().report_hit(part, damage)

func _process(delta: float) -> void:
	flash = maxf(0.0, flash - delta)
	if material:
		material.emission_energy_multiplier = 1.0 + flash * 24.0
	if respawn > 0.0:
		respawn -= delta
		if respawn <= 0.0:
			hp = 100
			mesh.visible = true
