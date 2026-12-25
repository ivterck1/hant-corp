"""Simplify the existing original model for CPU Canvas fallback only."""
import bpy, os,sys
base=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else os.getcwd()
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=os.path.join(base,'materia.glb'))
for obj in bpy.context.scene.objects:
 if obj.type!='MESH':continue
 bpy.context.view_layer.objects.active=obj
 mod=obj.modifiers.new('Lightweight CPU geometry','DECIMATE')
 mod.ratio=.19 if obj.name.startswith('Marble_') else .25
 bpy.ops.object.modifier_apply(modifier=mod.name)
bpy.ops.export_scene.gltf(filepath=os.path.join(base,'materia-lite.glb'),export_format='GLB',export_vertex_color='MATERIAL')
