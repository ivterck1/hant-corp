/* CPU renderer for devices where WebGL is disabled. Projects the very same
   sculpture's simplified 3D mesh, not an image sequence. Depth-sorted
   triangles and vertex normal lighting are an intentional low-detail fallback. */
export function makeCanvasRenderer(THREE){
 const canvas=document.createElement('canvas');
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)throw new Error('Canvas 2D unavailable');
 let w=1,h=1,ratio=1;
 const mvp=new THREE.Matrix4(),viewModel=new THREE.Matrix4(),normalMatrix=new THREE.Matrix3();
 const lightA=new THREE.Vector3(-.44,.74,.6).normalize();
 const lightB=new THREE.Vector3(.76,.29,.6).normalize();
 const lightC=new THREE.Vector3(.12,.66,-.75).normalize();
 const half=new THREE.Vector3(-.28,.44,1).normalize();
 const color=new THREE.Color();
 const cached=new WeakMap();
 const cl=(x)=>Math.min(1,Math.max(0,x));
 const srgb=x=>Math.round(255*(x<=.0031308?12.92*cl(x):1.055*Math.pow(cl(x),1/2.4)-.055));
 function vertexArrays(mesh){
  let result=cached.get(mesh);
  if(result)return result;
  const a=mesh.geometry.attributes,index=mesh.geometry.index;
  result={p:a.position.array,n:a.normal.array,c:a.color?.array,cs:a.color?.itemSize||3,idx:index?.array||null,count:a.position.count,
    x:new Float32Array(a.position.count),y:new Float32Array(a.position.count),z:new Float32Array(a.position.count),
    r:new Float32Array(a.position.count),g:new Float32Array(a.position.count),b:new Float32Array(a.position.count)};
  cached.set(mesh,result);return result;
 }
 function draw(scene,camera){
  scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
  ctx.clearRect(0,0,w,h);
  // Soft contact shadow on the ivory studio floor, independent of object rotation.
  const center=new THREE.Vector3(0,-2.32,0).project(camera);
  const gx=(center.x+1)*w/2,gy=(1-center.y)*h/2;
  const radius=Math.min(w,h)*.235;
  ctx.save();ctx.translate(gx,gy);ctx.scale(1,.19);
  const g=ctx.createRadialGradient(0,0,0,0,0,radius);
  g.addColorStop(0,'rgba(43,30,15,.22)');g.addColorStop(.45,'rgba(43,30,15,.11)');g.addColorStop(1,'rgba(43,30,15,0)');
  ctx.fillStyle=g;ctx.fillRect(-radius,-radius,radius*2,radius*2);ctx.restore();
  const faces=[];
  scene.traverse(mesh=>{
   if(!mesh.isMesh||!mesh.userData.cpuArt||!mesh.geometry.attributes.normal)return;
   const a=vertexArrays(mesh),mat=mesh.material;
   color.copy(mat.color||new THREE.Color(1,1,1));
   viewModel.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld);
   mvp.multiplyMatrices(camera.projectionMatrix,viewModel);
   normalMatrix.getNormalMatrix(mesh.matrixWorld);
   const m=mvp.elements,nm=normalMatrix.elements,v=viewModel.elements;
   const ribbon=mesh.name==='Ribbon';
   for(let i=0;i<a.count;i++){
    const j=3*i,x=a.p[j],y=a.p[j+1],z=a.p[j+2];
    const cw=m[3]*x+m[7]*y+m[11]*z+m[15];
    a.x[i]=(1+(m[0]*x+m[4]*y+m[8]*z+m[12])/cw)*w*.5;
    a.y[i]=(1-(m[1]*x+m[5]*y+m[9]*z+m[13])/cw)*h*.5;
    a.z[i]=-(v[2]*x+v[6]*y+v[10]*z+v[14]);
    const Nx=a.n[j],Ny=a.n[j+1],Nz=a.n[j+2];
    let nx=nm[0]*Nx+nm[3]*Ny+nm[6]*Nz,ny=nm[1]*Nx+nm[4]*Ny+nm[7]*Nz,nz=nm[2]*Nx+nm[5]*Ny+nm[8]*Nz;
    const len=Math.hypot(nx,ny,nz)||1;nx/=len;ny/=len;nz/=len;
    const dot=L=>Math.max(0,nx*L.x+ny*L.y+nz*L.z);
    const illum=.34+.48*dot(lightA)+.23*dot(lightB)+.23*dot(lightC);
    const spec=(ribbon?.24:.07)*Math.pow(dot(half),ribbon?15:26);
    const k=i*a.cs;
    const cr=a.c?a.c[k]:color.r,cg=a.c?a.c[k+1]:color.g,cb=a.c?a.c[k+2]:color.b;
    a.r[i]=cl(cr*illum+spec);a.g[i]=cl(cg*illum+spec*.85);a.b[i]=cl(cb*illum+spec*.72);
   }
   const count=a.idx?a.idx.length:a.count;
   for(let j=0;j<count;j+=3){
    const i=a.idx?a.idx[j]:j,k=a.idx?a.idx[j+1]:j+1,l=a.idx?a.idx[j+2]:j+2;
    const x=a.x[i],y=a.y[i],xx=a.x[k],yy=a.y[k],xxx=a.x[l],yyy=a.y[l];
    if((xx-x)*(yyy-y)-(yy-y)*(xxx-x)>=0)continue;
    if(Math.max(x,xx,xxx)<-1||Math.min(x,xx,xxx)>w+1||Math.max(y,yy,yyy)<-1||Math.min(y,yy,yyy)>h+1)continue;
    faces.push({a,i,k,l,z:(a.z[i]+a.z[k]+a.z[l])/3});
   }
  });
  faces.sort((a,b)=>b.z-a.z);
  ctx.lineJoin='round';ctx.lineWidth=.6;
  for(const f of faces){
   const {a,i,k,l}=f;
   const paint='rgb('+srgb((a.r[i]+a.r[k]+a.r[l])/3)+','+srgb((a.g[i]+a.g[k]+a.g[l])/3)+','+srgb((a.b[i]+a.b[k]+a.b[l])/3)+')';
   ctx.fillStyle=paint;ctx.strokeStyle=paint;
   ctx.beginPath();ctx.moveTo(a.x[i],a.y[i]);ctx.lineTo(a.x[k],a.y[k]);ctx.lineTo(a.x[l],a.y[l]);ctx.closePath();ctx.fill();ctx.stroke();
  }
 }
 return {
  domElement:canvas,
  setSize(width,height){w=width;h=height;ratio=Math.min(1,960/Math.max(w,h));canvas.width=Math.max(1,Math.round(w*ratio));canvas.height=Math.max(1,Math.round(h*ratio));ctx.setTransform(ratio,0,0,ratio,0,0)},
  render:draw,dispose(){canvas.remove()}
 };
}
