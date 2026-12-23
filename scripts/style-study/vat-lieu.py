#!/usr/bin/env python3
"""Dựng thử một khối 3D bằng nhiều vật liệu, để khớp style trong file mẫu.

  python vat-lieu.py <khối.glb | hop-qua> <vật liệu,... | tat-ca> <thư mục ra> [cỡ ảnh=420] [số luồng=2]

Khối .glb lấy từ bộ 3D bằng xuat-khoi.mjs: giữ màu của từng phần, chỉ thay chất liệu.
Cần gói bpy (pip install bpy). Ảnh ra: PNG nền trong suốt.
"""
import sys, time
from pathlib import Path
import bpy
from mathutils import Matrix, Vector

khoi, muon, ra = sys.argv[1], sys.argv[2], Path(sys.argv[3]).resolve()
co, luong = int(sys.argv[4]) if len(sys.argv) > 4 else 420, int(sys.argv[5]) if len(sys.argv) > 5 else 2

# Mỗi chất: thông số cho phần chính, phần phụ (để trống là dùng chung), màu thử cho hộp quà (thân, nắp, nơ), và cách sửa khối.
BONG = dict(Coat_Weight=1.0, Coat_Roughness=0.04)
CHAT = {
    "dat-set": dict(chinh=dict(Roughness=0.78, Subsurface_Weight=0.25, Subsurface_Scale=0.12, gon=0.35), mau=("#ff6b57", "#ff7f6b", "#ffd36b"), bo=0.2),
    "nhua-mem": dict(chinh=dict(Roughness=0.5, Sheen_Weight=0.5, Sheen_Roughness=0.4, Subsurface_Weight=0.3, Subsurface_Scale=0.15), mau=("#8f7bff", "#a594ff", "#ffffff"), bo=0.24),
    "nhua-bong": dict(chinh=dict(Roughness=0.22, **BONG), mau=("#ff3b30", "#ff4d42", "#ffc22e")),
    "men-su": dict(chinh=dict(Roughness=0.12, Subsurface_Weight=0.2, Subsurface_Scale=0.1, **BONG), mau=("#fbfaf6", "#ffffff", "#1f4fc4"), bo=0.18),
    "nhoi-bong": dict(chinh=dict(Roughness=1.0, tu_sang=0.12), mau=("#ffb48c", "#ffc3a1", "#f6dfc2"), bo=0.26, long=0.07),
    "kinh-mo": dict(chinh=dict(Roughness=0.5, Transmission_Weight=0.82, IOR=1.2, Coat_Weight=1.0, Coat_Roughness=0.08, tu_sang=0.2), phu=dict(Roughness=0.3, Coat_Weight=0.8), mau=("#9fc3ff", "#bcd6ff", "#2f74ff"), vo=0.07),
    "kinh-trong": dict(chinh=dict(Roughness=0.012, Transmission_Weight=1.0, IOR=1.45), phu=dict(Roughness=0.03, Transmission_Weight=0.7, IOR=1.45), mau=("#e3f5ff", "#ecf8ff", "#59cfff"), vo=0.09),
    "kim-loai": dict(chinh=dict(Metallic=1.0, Roughness=0.18), mau=("#f2b53c", "#f7c557", "#f4f1ea")),
    "cau-vong": dict(chinh=dict(Metallic=0.9, Roughness=0.14, Thin_Film_Thickness=430.0, Thin_Film_IOR=1.7), mau=("#dfe6ff", "#eef0ff", "#ffd9f4")),
    "thoi-phong": dict(chinh=dict(Roughness=0.12, Metallic=0.35, Coat_Weight=1.0), mau=("#ff5fa2", "#ff7fb5", "#ffe07a"), phong=0.42),
}

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.engine = "CYCLES"
C = S.cycles
C.device, C.samples, C.use_denoising, C.use_adaptive_sampling, C.adaptive_threshold = "CPU", 96, True, True, 0.02
C.max_bounces = C.transparent_max_bounces = 12
C.transmission_bounces = 10
C.caustics_refractive = C.caustics_reflective = False
C.film_transparent_glass, C.film_transparent_roughness = True, 0.6
S.render.film_transparent = True
S.render.resolution_x = S.render.resolution_y = co
S.render.image_settings.file_format, S.render.image_settings.color_mode = "PNG", "RGBA"
S.view_settings.view_transform = "Khronos PBR Neutral"
S.render.threads_mode, S.render.threads = "FIXED", luong


def them(o):
    S.collection.objects.link(o)
    return o


def mau(h):
    v = [int(h.lstrip("#")[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return (*((x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in v), 1)


def chat(c, gon=0, tu_sang=0, **k):
    """Principled BSDF màu c; gon: gợn bề mặt; tu_sang: tự sáng nhẹ để không bị tối."""
    m = bpy.data.materials.new("chat")
    m.use_nodes = True
    t = m.node_tree
    b = next(n for n in t.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = c
    for ten, v in k.items():
        b.inputs[ten.replace("_", " ")].default_value = v
    if tu_sang:
        b.inputs["Emission Color"].default_value, b.inputs["Emission Strength"].default_value = c, tu_sang
    if gon:
        toa, hat, loi = (t.nodes.new(x) for x in ("ShaderNodeTexCoord", "ShaderNodeTexNoise", "ShaderNodeBump"))
        hat.inputs["Scale"].default_value, hat.inputs["Detail"].default_value = 3.2, 6
        loi.inputs["Strength"].default_value, loi.inputs["Distance"].default_value = gon, 0.05
        t.links.new(toa.outputs["Object"], hat.inputs["Vector"])
        t.links.new(hat.outputs[0], loi.inputs["Height"])
        t.links.new(loi.outputs[0], b.inputs["Normal"])
    return m


def hop(kich, tai, bo, m, phong=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=tai)
    o = bpy.context.object
    o.scale = kich
    bpy.ops.object.transform_apply(location=False, scale=True)
    o.data.shade_smooth()
    if phong:
        a = o.modifiers.new("min", "SUBSURF")
        a.levels = a.render_levels = 5
        for d in o.data.attributes.new("crease_edge", "FLOAT", "EDGE").data:
            d.value = phong
        c = o.modifiers.new("cang", "CAST")
        c.factor, c.cast_type = 0.16, "SPHERE"
    else:
        a = o.modifiers.new("bo", "BEVEL")
        a.width, a.segments, a.limit_method = bo, 8, "NONE"
    o.data.materials.append(m)
    return o


def ong(diem, r, m, det=1.0):
    cu = bpy.data.curves.new("ong", "CURVE")
    cu.dimensions, cu.bevel_depth, cu.bevel_resolution, cu.resolution_u = "3D", r, 8, 24
    sp = cu.splines.new("NURBS")
    sp.points.add(len(diem) - 1)
    for p, q in zip(sp.points, diem):
        p.co = (*q, 1)
    sp.use_cyclic_u, sp.order_u = True, 4
    o = them(bpy.data.objects.new("ong", cu))
    o.scale = (1, det, 1)
    cu.materials.append(m)
    return o


def hop_qua(x):
    than, nap, no = (chat(mau(h), **(x["chinh"] if i < 2 else x.get("phu", x["chinh"]))) for i, h in enumerate(x["mau"]))
    bo, p = x.get("bo", 0.12), x.get("phong", 0)
    ds = [hop((1.72, 1.72, 1.3), (0, 0, -0.4), bo, than, p), hop((1.98, 1.98, 0.46), (0, 0, 0.42), bo * 0.9, nap, p and p + 0.1)]
    ds += [hop(k, (0, 0, z), b, no) for k, z, b in (((0.36, 1.76, 1.32), -0.4, 0.04), ((1.76, 0.36, 1.32), -0.4, 0.04), ((0.38, 2.03, 0.5), 0.42, 0.05), ((2.03, 0.38, 0.5), 0.42, 0.05))]
    ds += [ong([(s * a, 0, z) for a, z in ((0.05, 0.72), (0.28, 1.2), (0.86, 1.42), (1.02, 1.02), (0.62, 0.76))], 0.15, no, 1.5) for s in (-1, 1)]
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, location=(0, -0.03, 0.86))
    nut = bpy.context.object
    nut.scale = (0.25, 0.3, 0.21)
    nut.data.shade_smooth()
    nut.data.materials.append(no)
    return ds + [nut], ds[:2]


def tu_glb(x, xoay):
    truoc = set(S.objects)
    bpy.ops.import_scene.gltf(filepath=str(Path(khoi).resolve()))
    ds = [o for o in S.objects if o not in truoc and o.type == "MESH"]
    bpy.context.view_layer.update()
    for o in ds:
        o.data.transform(o.matrix_world)
        o.parent, o.matrix_world = None, Matrix()
    diem = [v.co for o in ds for v in o.data.vertices]
    lo, hi = (Vector(g(p[i] for p in diem) for i in range(3)) for g in (min, max))
    dua = xoay @ Matrix.Scale(2.75 / max(hi - lo), 4) @ Matrix.Translation(-(lo + hi) / 2)
    dien = {}
    for o in ds:
        o.data.transform(dua)
        goc = o.data.materials[0]
        dien[goc] = dien.get(goc, 0) + sum(f.area for f in o.data.polygons)
    lon = max(dien, key=dien.get)
    moi = {}
    for g in dien:
        c = tuple(next(n for n in g.node_tree.nodes if n.type == "BSDF_PRINCIPLED").inputs["Base Color"].default_value)
        # Mắt, mực đen thì giữ đen bóng ở mọi chất liệu
        moi[g] = chat(c, Roughness=0.08, **BONG) if max(c[:3]) < 0.03 else chat(c, **(x["chinh"] if g == lon else x.get("phu", x["chinh"])))
    than = [o for o in ds if o.data.materials[0] == lon]
    for o in ds:
        o.data.materials[0] = moi[o.data.materials[0]]
    return ds, than


def moc_long(ds, dai):
    for o in ds:
        bpy.ops.object.select_all(action="DESELECT")
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.convert(target="MESH")
        if max(next(n for n in o.data.materials[0].node_tree.nodes if n.type == "BSDF_PRINCIPLED").inputs["Base Color"].default_value[:3]) < 0.03:
            continue
        o.modifiers.new("long", "PARTICLE_SYSTEM")
        p = o.particle_systems[-1].settings
        p.type, p.use_advanced_hair, p.hair_length = "HAIR", True, dai
        p.count = int(9000 * sum(f.area for f in o.data.polygons))
        p.brownian_factor, p.root_radius, p.tip_radius, p.radius_scale = 0.012, 0.35, 0.08, 0.02


def den(tai, co_den, manh, c=(1, 1, 1)):
    l = bpy.data.lights.new("den", "AREA")
    l.size, l.energy, l.color = co_den, manh, c
    o = them(bpy.data.objects.new("den", l))
    o.location, o.rotation_euler = tai, (-Vector(tai)).to_track_quat("-Z", "Y").to_euler()


def phong_chup():
    """Đèn chính trên trái, đèn phụ phải, đèn viền sau; trời chuyển sắc và sàn loang để kim loại, kính có gì mà phản chiếu."""
    may = them(bpy.data.objects.new("may", bpy.data.cameras.new("may")))
    may.data.type, may.data.ortho_scale = "ORTHO", 3.5
    may.location = (5, -7, 5)
    may.rotation_euler = (Vector((0, 0, 0.12)) - may.location).to_track_quat("-Z", "Y").to_euler()
    S.camera = may
    den((-4, -4, 6), 2.6, 430)
    den((5, -3, 2), 4, 130, (1, 0.92, 0.86))
    den((2, 5, 4), 3, 260, (0.85, 0.9, 1))
    den((-6, -2, 0.5), 1.2, 90)
    W = S.world = bpy.data.worlds.new("troi")
    W.use_nodes = True
    t = W.node_tree
    nen, cuoi = (next(n for n in t.nodes if n.type == k) for k in ("BACKGROUND", "OUTPUT_WORLD"))
    toa, tach, doi, dai, sang, tia, tron = (t.nodes.new(f"ShaderNode{k}") for k in ("TexCoord", "SeparateXYZ", "MapRange", "ValToRGB", "Background", "LightPath", "MixShader"))
    doi.inputs[1].default_value, doi.inputs[2].default_value = -1, 1
    e = dai.color_ramp.elements
    e[0].position, e[0].color, e[1].position, e[1].color = 0, (0.42, 0.43, 0.48, 1), 1, (0.8, 0.88, 1, 1)
    for p, c in ((0.44, (0.34, 0.35, 0.4, 1)), (0.5, (1, 1, 1, 1)), (0.62, (0.62, 0.7, 0.84, 1))):
        e.new(p).color = c
    nen.inputs[1].default_value = 0.75
    sang.inputs[0].default_value, sang.inputs[1].default_value = (0.8, 0.9, 1, 1), 1.05
    for a, b in ((toa.outputs["Generated"], tach.inputs[0]), (tach.outputs[2], doi.inputs[0]), (doi.outputs[0], dai.inputs[0]), (dai.outputs[0], nen.inputs[0]), (tia.outputs["Is Transmission Ray"], tron.inputs[0]), (nen.outputs[0], tron.inputs[1]), (sang.outputs[0], tron.inputs[2]), (tron.outputs[0], cuoi.inputs[0])):
        t.links.new(a, b)
    bpy.ops.mesh.primitive_plane_add(size=16, location=(1.2, -1.6, -2.3))
    san = bpy.context.object
    san.visible_camera = san.visible_diffuse = san.visible_transmission = san.visible_shadow = False
    m = bpy.data.materials.new("san")
    m.use_nodes = True
    t = m.node_tree
    t.nodes.clear()
    cuoi, phat, loang, co_gian, toa = (t.nodes.new(f"ShaderNode{k}") for k in ("OutputMaterial", "Emission", "TexGradient", "Mapping", "TexCoord"))
    phat.inputs[1].default_value, loang.gradient_type, co_gian.inputs["Scale"].default_value = 1.5, "SPHERICAL", (0.26, 0.26, 0.26)
    for a, b in ((toa.outputs["Object"], co_gian.inputs[0]), (co_gian.outputs[0], loang.inputs[0]), (loang.outputs[0], phat.inputs[0]), (phat.outputs[0], cuoi.inputs[0])):
        t.links.new(a, b)
    san.data.materials.append(m)
    # Khối của bộ 3D đã nghiêng sẵn, nhìn từ mặt trước: xoay nó hướng về máy quay
    return may.rotation_euler.to_matrix().to_4x4() @ Matrix.Rotation(-1.5707963, 4, "X")


xoay = phong_chup()
ra.mkdir(parents=True, exist_ok=True)
for ten in CHAT if muon == "tat-ca" else muon.split(","):
    x, dau = CHAT[ten], time.time()
    ds, than = hop_qua(x) if khoi == "hop-qua" else tu_glb(x, xoay)
    if x.get("vo"):
        for o in than:
            a = o.modifiers.new("vo", "SOLIDIFY")
            a.thickness, a.offset = x["vo"], -1
    if x.get("long"):
        moc_long(ds, x["long"])
    S.render.filepath = str(ra / f"{Path(khoi).stem}-{ten}.png")
    bpy.ops.render.render(write_still=True)
    print(f"XONG {Path(khoi).stem} {ten} {time.time() - dau:.0f} giây", flush=True)
    for o in ds:
        bpy.data.objects.remove(o, do_unlink=True)
