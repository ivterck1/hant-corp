"""HANT MUSE / Materia. Original procedural sculpture, Blender 4.3.
Run: blender -b -t 6 -P modelo.py -- /path/to/output
Creates reusable GLB and matching preview still, using no external model assets.
"""
import bpy, math, sys, os
from mathutils import Vector, noise
from math import sin, cos, pi, sqrt
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else os.getcwd()
os.makedirs(out,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def b(v):
    return Vector((v[0],-v[2],v[1]))
def material(name,color,rough,metal=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*color,1)
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    return m
stone=material('Mármol veteado cálido',(.79,.75,.68),.31)
nt=stone.node_tree; p=nt.nodes.get('Principled BSDF')
p.inputs['Coat Weight'].default_value=.13
attr=nt.nodes.new('ShaderNodeVertexColor');attr.layer_name='Marble'
nt.links.new(attr.outputs['Color'],p.inputs['Base Color'])
orange=material('Satén naranja lacado',(.86,.045,.003),.31,.1)
p=orange.node_tree.nodes.get('Principled BSDF')
p.inputs['Coat Weight'].default_value=.32
p.inputs['Coat Roughness'].default_value=.24
def make_obj(name,v,f,mat,origin=None,marble=False):
    origin=origin or Vector((0,0,0))
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata([b(q-origin) for q in v],[],f);mesh.update()
    ob=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(ob)
    ob.location=b(origin);ob.data.materials.append(mat)
    for poly in mesh.polygons: poly.use_smooth=True
    if marble:
      col=mesh.color_attributes.new(name='Marble',type='FLOAT_COLOR',domain='POINT')
      for i,q in enumerate(v):
        n=noise.fractal(b(q)*2.25,1.0,2.0,4)
        n2=noise.noise_vector(b(q)*4.2)[0]
        wave=sin(8.7*(q.x+.52*q.y-.18*q.z)+3.5*n+1.15*sin(q.y*3.1))
        vein=(max(0,(abs(wave)-.88)/.12)**2)*(.32+.19*n2)
        cloud=.045*n + .019*n2
        col.data[i].color=(max(.28,.82-vein+cloud),max(.27,.786-vein+cloud),max(.25,.73-vein*.91+cloud),1)
    return ob
def center(t):
    return Vector((1.10*cos(t)+.11*cos(2*t+.5)-.056*sin(3*t),
                   1.40*sin(t)+.08*sin(2*t-.8),
                   .32*sin(2*t+.55)+.21*cos(t-.25)))
def tangent(t):return (center(t+.001)-center(t-.001)).normalized()
def ring(t,alpha,bevel):
    c=center(t);T=tangent(t);N=Vector((cos(t),sin(t),.12*cos(2*t)))
    N=(N-T*N.dot(T)).normalized();B=T.cross(N).normalized()
    twist=.40*sin(t*1.4)+.22*cos(2*t)
    u=N*cos(twist)+B*sin(twist);v=-N*sin(twist)+B*cos(twist)
    radi=.365+.08*cos(t*2+.9)+.035*sin(t*3+.4)
    rib=1+.095*cos(3*alpha-1.5*t)+.025*sin(5*alpha+t)
    return c+(u*(radi*cos(alpha)*rib)+v*(radi*.87*sin(alpha)*rib))*bevel
objects=[]
count=5
for i in range(count):
    a0=2*pi*i/count+.10+.014
    a1=2*pi*(i+1)/count+.10-.014
    v=[];f=[];steps=38;sides=42
    for j in range(steps+1):
        s=j/steps;t=a0+(a1-a0)*s
        bevel=1-.13*(max(0,1-s/.045)**2+max(0,1-(1-s)/.045)**2)
        for k in range(sides):v.append(ring(t,2*pi*k/sides,bevel))
    for j in range(steps):
      for k in range(sides):
        a=j*sides+k;c=j*sides+(k+1)%sides
        f.append((a,c,c+sides,a+sides))
    # Bevelled flat fracture caps close each solid.
    f.append(tuple(reversed(range(sides))));f.append(tuple(steps*sides+k for k in range(sides)))
    ob=make_obj('Marble_%02d'%(i+1),v,f,stone,center((a0+a1)/2),True)
    ob.data.polygons[-1].use_smooth=False;ob.data.polygons[-2].use_smooth=False
    objects.append(ob)
# Catmull-Rom interpolation of a continuous, genuinely spatial ribbon.
P=[Vector(v) for v in [(-1.90,.68,-.12),(-1.55,1.0,.18),(-.88,.77,.66),
    (-.20,.36,.88),(.53,.19,.79),(1.18,.48,.40),(1.55,.94,-.30),
    (1.02,1.26,-.76),(.15,.85,-.90),(-.56,.02,-.63),(-.39,-.86,-.55),
    (.29,-1.19,-.25),(1.05,-.91,.36),(1.75,-.49,.65),(1.92,-.21,.22)]]
def curve(s):
    t=max(0,min(.999999,s))*(len(P)-1);i=int(t);u=t-i
    a=P[max(0,i-1)];bb=P[i];c=P[min(len(P)-1,i+1)];d=P[min(len(P)-1,i+2)]
    return .5*((2*bb)+(-a+c)*u+(2*a-5*bb+4*c-d)*u*u+(-a+3*bb-3*c+d)*u*u*u)
v=[];f=[];steps=175;cols=10
for j in range(steps+1):
    s=j/steps;c=curve(s);T=(curve(min(.999999,s+.001))-curve(max(0,s-.001))).normalized()
    N=Vector((0,0,1)).cross(T)
    if N.length<.02:N=Vector((0,1,0)).cross(T)
    N.normalize();B=T.cross(N).normalized()
    twist=.85*sin(s*3*pi-.4)+.35*cos(s*5*pi)
    U=N*cos(twist)+B*sin(twist);V=T.cross(U).normalized()
    w=.32*(.45+.55*min(1,s*10,(1-s)*10))*(1+.13*sin(s*8*pi))
    for k in range(cols+1):
      a=(k/cols-.5)*2
      v.append(c+U*(a*w/2)+V*(.038*(1-a*a)+.013*sin(a*pi)*sin(s*7*pi)))
for j in range(steps):
 for k in range(cols):
    a=j*(cols+1)+k
    f.append((a,a+1,a+1+cols+1,a+cols+1))
ribbon=make_obj('Ribbon',v,f,orange,Vector((0,0,0)))
bpy.context.view_layer.objects.active=ribbon;ribbon.select_set(True)
sol=ribbon.modifiers.new('Espesor real del satén','SOLIDIFY');sol.thickness=.018
bpy.ops.object.modifier_apply(modifier=sol.name);ribbon.select_set(False)
objects.append(ribbon)
# Export art only. Studio lighting and camera belong to the poster, not the asset.
bpy.ops.object.select_all(action='DESELECT')
for ob in objects:ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'materia.glb'),export_format='GLB',use_selection=True,export_yup=True,export_vertex_color='MATERIAL')
bpy.ops.object.select_all(action='DESELECT')
# Camera and studio: soft, warm light; no visual clutter.
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-1.83))
floor=bpy.context.object;floor.data.materials.append(material('Papel marfil',(.78,.70,.58),.85))
def area(name,loc,power,size,color):
    d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='DISK';d.size=size;d.color=color
    ob=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(ob);ob.location=b(loc)
    ob.rotation_euler=(Vector((0,0,0))-ob.location).to_track_quat('-Z','Y').to_euler()
area('Key',(-3.5,5,5),1000,4.3,(1,.91,.78))
area('Fill',(4,1.9,3),440,4.0,(.89,.94,1))
area('Rim',(1,4,-4),900,3.2,(1,.85,.69))
bpy.ops.object.camera_add(location=b((3.6,2.9,9.7)))
cam=bpy.context.object;cam.rotation_euler=(b((0,-.13,0))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=68;bpy.context.scene.camera=cam
world=bpy.context.scene.world;world.use_nodes=True
world.node_tree.nodes['Background'].inputs[0].default_value=(.68,.57,.46,1);world.node_tree.nodes['Background'].inputs[1].default_value=.33
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=48;sc.cycles.use_denoising=False
sc.render.resolution_x=680;sc.render.resolution_y=680;sc.render.resolution_percentage=100
sc.view_settings.view_transform='AgX';sc.render.image_settings.file_format='WEBP';sc.render.image_settings.quality=86
sc.render.film_transparent=True;floor.is_shadow_catcher=True;sc.render.image_settings.color_mode='RGBA';sc.render.filepath=os.path.join(out,'materia.webp');bpy.ops.render.render(write_still=True)
