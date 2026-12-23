"""Bảng chất liệu của style 1, cùng một khối đổi vật liệu: python chat-lieu.py <tên> <ra.png> [cỡ=300] [mẫu=64] [luồng=2]"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from kit3d import *
from kit3d import _node
def khoi_vuong(m, r=.26, kt=1.3): return hop((kt, kt, kt), r, m, 12)
def _da(c='#a5552b'):
    """da thuộc: vân hạt voronoi"""
    m = chat(c, .46, 0, Coat_Weight=.15, Coat_Roughness=.35); t = m.node_tree; tc = _node(m, 'ShaderNodeTexCoord'); v = _node(m, 'ShaderNodeTexVoronoi', feature='SMOOTH_F1'); v.inputs['Scale'].default_value = 34; no = _node(m, 'ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 9; mx = _node(m, 'ShaderNodeMix', data_type='VECTOR'); mx.inputs[0].default_value = .06; t.links.new(tc.outputs['Object'], no.inputs['Vector']); t.links.new(tc.outputs['Object'], mx.inputs[4]); t.links.new(no.outputs['Color'], mx.inputs[5]); t.links.new(mx.outputs[1], v.inputs['Vector']); bu = _node(m, 'ShaderNodeBump'); bu.invert = True; bu.inputs['Strength'].default_value = .55; bu.inputs['Distance'].default_value = .012; t.links.new(v.outputs['Distance'], bu.inputs['Height']); t.links.new(bu.outputs[0], t.nodes['Principled BSDF'].inputs['Normal']); return m
def long_(o, c, n=16000, dai_=.15, con=16):
    """lông: hạt tóc của Blender"""
    m = bpy.data.materials.new('long'); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = mau(c); b.inputs['Roughness'].default_value = .55; b.inputs['Sheen Weight'].default_value = .3; o.data.materials.append(m)
    o.modifiers.new('long', 'PARTICLE_SYSTEM'); s = o.particle_systems[0].settings; s.type = 'HAIR'; s.count, s.hair_length, s.hair_step, s.render_step, s.display_step = n, dai_, 4, 4, 4; s.material = len(o.data.materials); s.child_type = 'INTERPOLATED'; s.rendered_child_count = con; s.child_percent = con; s.clump_factor = .12; s.roughness_1, s.roughness_1_size = .03, .6; s.roughness_2, s.roughness_2_size = .05, .4; s.root_radius, s.tip_radius = .006, .0012; s.radius_scale = 1.0; s.normal_factor = .05; s.tangent_factor = .02; s.object_align_factor = (-.012, 0, -.045); s.brownian_factor = .010; o.particle_systems[0].seed = 3
def lam(t):
    the(28, 22, 8)
    if t == 'long': o = khoi_vuong(chat('#e0559f', .9), .34, 1.22); long_(o, '#f078bb'); return
    if t == 'kim-loai-xuoc': tien([(0, .42), (.60, .42), (.66, .50), (.80, .50), (.80, -.42), (0, -.42)], kim_loai('#cfcccb', .27, xuoc=.75), [0, .04, .05, .06, .06, 0], 128, goc=0); return
    khoi_vuong({'nhua-trang': lambda: nhua(TRANG), 'nhua-mau': lambda: nhua('#f45c1c', .34), 'nhua-bong': lambda: nhua('#8450ee', .22, 0, Coat_Weight=.7, Coat_Roughness=.05), 'cao-su': cao_su, 'vang': lambda: kim_loai('#fbc96c', .2), 'kinh': lambda: kinh('#f4faff', 0, 1.45), 'thach': lambda: thach('#ff4f8f'), 'giay': giay, 'kraft': kraft, 'vai': lambda: vai('#1f8f4d', 17, .9, uv_=False), 'da': _da}[t]())
if __name__ == '__main__':
    ten, ra = sys.argv[1], sys.argv[2]; co, mau_, lu = (int(a) for a in (sys.argv[3:6] + ['300', '64', '2'][len(sys.argv) - 3:]))
    the_gioi(); den(); lam(ten); canh(.66 if ten == 'long' else .84); GOC.location.z += .15 * (ten == 'long'); xuat(os.path.abspath(ra), co, mau_, lu)
