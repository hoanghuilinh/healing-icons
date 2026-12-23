#!/usr/bin/env python3
"""Đọc một file 3D mẫu: khối, vật liệu, đèn, máy quay; rồi chụp ba góc.

  python ba-chieu.py <file .blend .glb .gltf .fbx .obj .stl .ply .usdz> <thư mục ra> [cỡ ảnh]

Cần gói bpy (Blender bản chạy bằng lệnh). Không chạy script nằm trong file .blend.
"""
import json, math, sys
from pathlib import Path
import bpy
from mathutils import Vector

f, ra, co = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve(), int(sys.argv[3]) if len(sys.argv) > 3 else 400
ra.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.use_scripts_auto_execute = False
d = f.suffix.lower()
if d == ".blend":
    bpy.ops.wm.open_mainfile(filepath=str(f), use_scripts=False)
else:
    {".glb": bpy.ops.import_scene.gltf, ".gltf": bpy.ops.import_scene.gltf, ".fbx": bpy.ops.import_scene.fbx, ".obj": bpy.ops.wm.obj_import, ".stl": bpy.ops.wm.stl_import, ".ply": bpy.ops.wm.ply_import, ".usdz": bpy.ops.wm.usd_import, ".usd": bpy.ops.wm.usd_import, ".usdc": bpy.ops.wm.usd_import}[d](filepath=str(f))
S = bpy.context.scene
gon = lambda v: [round(x, 3) for x in v] if hasattr(v, "__len__") else round(v, 3) if isinstance(v, float) else v


def chat(m):
    r = {"tên": m.name}
    for n in m.node_tree.nodes if m.node_tree else []:
        if n.type == "BSDF_PRINCIPLED":
            for i in n.inputs:
                if i.is_linked:
                    r[i.name] = f"lấy từ {i.links[0].from_node.bl_label}"
                elif hasattr(i, "default_value") and i.name in ("Base Color", "Metallic", "Roughness", "IOR", "Alpha", "Transmission Weight", "Subsurface Weight", "Coat Weight", "Coat Roughness", "Sheen Weight", "Thin Film Thickness", "Emission Strength"):
                    r[i.name] = gon(i.default_value)
        elif n.type not in ("OUTPUT_MATERIAL",):
            r.setdefault("nút khác", []).append(n.bl_label)
    return r


khoi = [o for o in S.objects if o.type in ("MESH", "CURVE", "SURFACE", "FONT", "META")]
kq = {
    "khối": [{"tên": o.name, "loại": o.type, "đa giác": len(o.data.polygons) if o.type == "MESH" else None, "bổ trợ": [m.type for m in o.modifiers], "vật liệu": [s.material.name for s in o.material_slots if s.material]} for o in khoi][:80],
    "vật liệu": [chat(m) for m in bpy.data.materials if m.users][:40],
    "đèn": [{"loại": o.data.type, "mạnh": gon(o.data.energy), "màu": gon(o.data.color), "cỡ": gon(getattr(o.data, "size", getattr(o.data, "shadow_soft_size", 0.0))), "vị trí": gon(o.matrix_world.translation)} for o in S.objects if o.type == "LIGHT"],
    "máy quay": [{"kiểu": o.data.type, "tiêu cự": gon(o.data.lens), "nghiêng xuống (độ)": round(90 - math.degrees(o.rotation_euler.x), 1), "xoay (độ)": round(math.degrees(o.rotation_euler.z), 1)} for o in S.objects if o.type == "CAMERA"],
    "máy dựng": S.render.engine, "màu ra": S.view_settings.view_transform,
}
(ra / f"{f.stem}.json").write_text(json.dumps(kq, ensure_ascii=False, indent=1), "utf8")
print(json.dumps(kq, ensure_ascii=False)[:3500])
if not khoi:
    raise SystemExit("File không có khối nào để chụp")
bpy.context.view_layer.update()
diem = [o.matrix_world @ Vector(c) for o in khoi for c in o.bound_box]
lo, hi = (Vector(g(p[i] for p in diem) for i in range(3)) for g in (min, max))
giua, dai = (lo + hi) / 2, max((hi - lo).length, 1e-6)
S.render.engine, S.cycles.samples, S.cycles.use_denoising = "CYCLES", 48, True
S.render.resolution_x = S.render.resolution_y = co
S.render.resolution_percentage = 100
S.render.film_transparent = True
S.render.image_settings.file_format, S.render.image_settings.color_mode = "PNG", "RGBA"
if S.camera:
    S.render.filepath = str(ra / f"{f.stem}-goc.png")
    bpy.ops.render.render(write_still=True)
if not kq["đèn"]:
    for vt, m in (((-1, -1.1, 1.5), 1), ((1.4, -0.8, 0.5), 0.35), ((0.4, 1.3, 1), 0.6)):
        den = bpy.data.lights.new("d", "AREA")
        den.size, den.energy = dai * 0.6, 32 * m * dai**2
        o = bpy.data.objects.new("d", den)
        S.collection.objects.link(o)
        o.location = giua + Vector(vt) * dai
        o.rotation_euler = (giua - o.location).to_track_quat("-Z", "Y").to_euler()
    w = S.world or bpy.data.worlds.new("w")
    S.world = w
    w.color = (0.5, 0.52, 0.56)
may = bpy.data.objects.new("m", bpy.data.cameras.new("m"))
may.data.type, may.data.ortho_scale = "ORTHO", dai * 1.05
S.collection.objects.link(may)
S.camera = may
for ten, h in (("thang", (0, -1, 0)), ("ba-phan-tu", (0.62, -0.9, 0.6)), ("ngang", (1, 0, 0))):
    may.location = giua + Vector(h).normalized() * dai * 3
    may.data.clip_end = dai * 10
    may.rotation_euler = (giua - may.location).to_track_quat("-Z", "Y").to_euler()
    S.render.filepath = str(ra / f"{f.stem}-{ten}.png")
    bpy.ops.render.render(write_still=True)
print("Đã chụp:", ", ".join(sorted(p.name for p in ra.glob(f"{f.stem}-*.png"))))
