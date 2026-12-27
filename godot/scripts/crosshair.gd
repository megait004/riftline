extends Control

var spread := 6.0
var colour := Color(0.35, 1.0, 0.89, 0.9)

func _draw() -> void:
	var centre := size * 0.5
	for dir in [Vector2.LEFT, Vector2.RIGHT, Vector2.UP, Vector2.DOWN]:
		draw_line(centre + dir * spread, centre + dir * (spread + 7.0), colour, 2.0)
	draw_circle(centre, 1.6, colour)
