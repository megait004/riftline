class_name ModelUtil
extends RefCounted

static func global_bounds(root: Node) -> AABB:
	var box := AABB()
	var started := false
	for child in root.find_children("*", "MeshInstance3D", true, false):
		var mesh: MeshInstance3D = child
		if mesh.mesh == null:
			continue
		var world: AABB = mesh.global_transform * mesh.get_aabb()
		box = world if not started else box.merge(world)
		started = true
	return box

static func local_bounds(root: Node3D) -> AABB:
	var box := AABB()
	var started := false
	var inverse := root.global_transform.affine_inverse()
	for child in root.find_children("*", "MeshInstance3D", true, false):
		var mesh: MeshInstance3D = child
		if mesh.mesh == null:
			continue
		var local: AABB = (inverse * mesh.global_transform) * mesh.get_aabb()
		box = local if not started else box.merge(local)
		started = true
	return box

static func load_model(path: String) -> Node3D:
	var packed: PackedScene = load(path)
	if packed == null:
		push_error("Không nạp được " + path)
		return Node3D.new()
	return packed.instantiate()

# Wrap a glTF scene, then size it once it is inside the tree so skinned meshes
# and any exporter transforms are already accounted for.
static func fit(path: String, target: float, axis: int = 1) -> Node3D:
	var wrapper := Node3D.new()
	wrapper.add_child(load_model(path))
	wrapper.set_meta("fit_target", target)
	wrapper.set_meta("fit_axis", axis)
	normalize.call_deferred(wrapper)
	return wrapper

static func normalize(wrapper: Node3D) -> void:
	if not is_instance_valid(wrapper) or wrapper.get_child_count() == 0:
		return
	var model: Node3D = wrapper.get_child(0)
	var target := float(wrapper.get_meta("fit_target", 1.0))
	var axis := int(wrapper.get_meta("fit_axis", 1))
	var box := local_bounds(wrapper)
	if box.size[axis] <= 0.0:
		return
	var factor := target / box.size[axis]
	model.scale = Vector3.ONE * factor
	var centre := box.get_center()
	model.position = Vector3(-centre.x * factor, -centre.y * factor, -centre.z * factor)
