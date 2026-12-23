import bpy as b, math as m, os
from mathutils import Vector
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene;s.render.engine='CYCLES';s.cycles.use_denoising=False;s.cycles.samples=20;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=384;s.render.resolution_percentage=100
s.world=b.data.worlds.new('sun');s.world.color=(.58,.44,.48)
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
def mat(h):
 if h in b.data.materials:return b.data.materials[h]
 a=b.data.materials.new(h);a.diffuse_color=tuple((i/255)**2.2 for i in bytes.fromhex(h))+(1,);a.roughness=.38;return a
def finish(o,h,r=0):
 o.data.materials.append(mat(h))
 if r:
  mod=o.modifiers.new('round','BEVEL');mod.width=r;mod.segments=5
  o.modifiers.new('norm','WEIGHTED_NORMAL')
 o.parent=root;return o
def box(x,y,z,w,d,t,h,r=.04):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=b.context.object;o.dimensions=(w,d,t);b.ops.object.transform_apply(location=False,rotation=False,scale=True);return finish(o,h,r)
def ball(x,y,z,w,d,t,h):
 b.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=20,location=(x,y,z));o=b.context.object;o.scale=(w,d,t);b.ops.object.shade_smooth();return finish(o,h)
def cyl(x,y,z,r,t,h,front=False):
 b.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=t,location=(x,y,z),rotation=(m.pi/2 if front else 0,0,0));return finish(b.context.object,h,.018)
def ring(x,y,z,r,t,h,front=False):
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,location=(x,y,z),rotation=(m.pi/2 if front else 0,0,0));b.ops.object.shade_smooth();return finish(b.context.object,h)
def light(p,e,size,c):
 b.ops.object.light_add(type='AREA',location=p);o=b.context.object;o.data.energy=e;o.data.shape='DISK';o.data.size=size;o.data.color=c;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
light((-3,-4,5),520,4,(1,.8,.6));light((-2,3,4),700,3,(1,.67,.38));light((4,-2,2),170,4,(.9,.8,1))
b.ops.object.camera_add(location=(2.6,-7,3.45));cam=b.context.object;s.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=2.35;cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
C='fff1d8';P='f06763';D='412342';G='448877';Y='ffbb36';B='7971cf';K='211c2b'
for i,n in enumerate(['cat','clock','books','cactus','headphones','duck','parcel']):
 b.ops.object.empty_add(type='PLAIN_AXES',location=(0,0,0));root=b.context.object;root.name=n
 if i==0:
  ball(0,0,-.22,.53,.43,.56,Y);ball(0,-.32,-.24,.34,.14,.4,C);ball(0,0,.28,.62,.51,.49,Y)
  for a in (-1,1):
   ball(.39*a,0,.62,.19,.17,.28,Y);ball(.39*a,-.12,.65,.12,.08,.16,P);ball(.23*a,-.477,.32,.051,.039,.065,K);ball(.25*a,-.32,-.65,.21,.18,.13,C);ball(.11*a,-.48,.2,.13,.06,.097,C)
  ball(0,-.55,.23,.054,.03,.04,D);ring(0,-.47,-.07,.13,.035,P,True)
 if i==1:
  cyl(0,0,0,.68,.42,P,1);cyl(0,-.225,0,.59,.04,C,1);ring(0,-.25,0,.59,.04,Y,1)
  for j in range(12):ball(.49*m.sin(j*m.pi/6),-.254,.49*m.cos(j*m.pi/6),.036,.02,.036,D)
  for a in (-1,1):
   ball(.48*a,0,.62,.29,.23,.15,P).rotation_euler.y=a*.6;box(.38*a,0,-.63,.11,.18,.29,D).rotation_euler.y=-a*.4
  box(-.115,-.29,.11,.06,.04,.35,D).rotation_euler.y=-.8;box(.15,-.29,.12,.055,.04,.42,D).rotation_euler.y=.9;ball(0,-.33,0,.07,.04,.07,Y)
 if i==2:
  for j,h in enumerate([B,P,G]):
   z=-.35+j*.27;x=j*.058
   box(x,0,z,1.53-j*.1,1,.23,C)
   for dz in [-.119,.119]:box(x,0,z+dz,1.61-j*.1,1.06,.05,h)
   box(x,-.52,z,1.61-j*.1,.1,.28,h);box(x,-.579,z,.54,.01,.087,Y)
 if i==3:
  cyl(0,0,-.45,.44,.62,B);ring(0,0,-.15,.435,.06,C);cyl(0,0,-.14,.4,.03,D)
  for x,z,r in [(0,.2,.33),(.33,.41,.17),(-.29,.33,.14)]:
   ball(x,0,z,r,r*.8,r*1.6,G)
   for a in (-1,0,1):ball(x+.06*a,-r*.79,z+.06*(a%2),.018,.018,.023,C)
  for j in range(6):ball(.11*m.cos(j),.11*m.sin(j),.74,.083,.083,.078,P)
  ball(0,0,.8,.08,.08,.06,Y)
 if i==4:
  ring(0,0,0,.64,.083,B,True)
  for a in (-1,1):
   ball(.56*a,-.05,-.37,.25,.36,.39,B);ball(.39*a,-.05,-.37,.14,.34,.36,C);ball(.75*a,-.05,-.37,.09,.22,.23,P)
 if i==5:
  ball(0,0,-.21,.6,.58,.43,Y);ball(0,-.22,.23,.425,.4,.41,Y);ball(0,-.64,.14,.28,.21,.084,'f17821')
  for a in [-1,1]:
   ball(.19*a,-.57,.31,.04,.04,.06,K);ball(.51*a,0,-.22,.14,.37,.21,'ff9a27')
 if i==6:
  box(0,0,0,1.55,1.22,1.13,'c88955');box(0,0,0,.25,1.235,1.15,'efbe85');box(.4,-.623,.06,.48,.015,.31,C);ball(.4,-.64,.06,.1,.012,.1,P)
 s.render.filepath=os.path.abspath('art/'+n+'.png');b.ops.render.render(write_still=True);root.location.x=4*(i+1)
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('objects.blend'))
b.ops.object.select_all(action='DESELECT')
for o in s.objects:
 if o.type in ('MESH','EMPTY'):o.select_set(True)
b.ops.export_scene.gltf(filepath=os.path.abspath('objects.glb'),use_selection=True,export_apply=True)
