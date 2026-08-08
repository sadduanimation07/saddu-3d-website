import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
const host=document.querySelector("#scene"), scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(45,host.clientWidth/host.clientHeight,.1,100);camera.position.set(0,.15,6.2);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0x8899ff,1.6));const key=new THREE.PointLight(0x9b5cff,60,14);key.position.set(3,3,4);scene.add(key);const cyan=new THREE.PointLight(0x00eaff,45,12);cyan.position.set(-3,-2,2);scene.add(cyan);
const group=new THREE.Group();scene.add(group);
const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,3),new THREE.MeshPhysicalMaterial({color:0x8a55ff,metalness:.7,roughness:.14,transmission:.2,thickness:1.4,clearcoat:1,clearcoatRoughness:.1}));group.add(core);
const inner=new THREE.Mesh(new THREE.SphereGeometry(.72,32,32),new THREE.MeshBasicMaterial({color:0x00eaff,transparent:true,opacity:.22}));group.add(inner);
const wire=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.75,2)),new THREE.LineBasicMaterial({color:0x55e8ff,transparent:true,opacity:.3}));group.add(wire);
const shell=new THREE.Mesh(new THREE.SphereGeometry(1.9,24,24),new THREE.MeshBasicMaterial({color:0x9b5cff,wireframe:true,transparent:true,opacity:.08}));group.add(shell);
for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(2.02+i*.17,.012,8,160),new THREE.MeshBasicMaterial({color:i%2?0x9b5cff:0x00eaff,transparent:true,opacity:.45}));r.rotation.x=Math.PI*(.28+i*.16);r.rotation.y=Math.PI*(.12+i*.2);r.userData.speed=(i+1)*.0018;group.add(r)}
const sats=new THREE.Group();group.add(sats);for(let i=0;i<12;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.025+Math.random()*.03,10,10),new THREE.MeshBasicMaterial({color:i%2?0x00eaff:0xffffff}));const a=i/12*Math.PI*2;d.position.set(Math.cos(a)*2.5,Math.sin(a*1.7)*1.5,Math.sin(a)*1.9);sats.add(d)}
const bgScene=new THREE.Scene(),bgCam=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);bgCam.position.z=5;
const bgRenderer=new THREE.WebGLRenderer({canvas:document.querySelector("#bg"),antialias:true,alpha:true});bgRenderer.setPixelRatio(Math.min(devicePixelRatio,1.5));bgRenderer.setSize(innerWidth,innerHeight);
const count=1100,pos=new Float32Array(count*3);for(let i=0;i<count*3;i+=3){pos[i]=(Math.random()-.5)*16;pos[i+1]=(Math.random()-.5)*10;pos[i+2]=(Math.random()-.5)*12}
const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));const particles=new THREE.Points(pg,new THREE.PointsMaterial({color:0x9ea8ff,size:.018,transparent:true,opacity:.72}));bgScene.add(particles);
const pointer={x:0,y:0,tx:0,ty:0};function setPointer(x,y){pointer.tx=x/innerWidth*2-1;pointer.ty=-(y/innerHeight)*2+1}
addEventListener("pointermove",e=>setPointer(e.clientX,e.clientY),{passive:true});
addEventListener("resize",()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);bgCam.aspect=innerWidth/innerHeight;bgCam.updateProjectionMatrix();bgRenderer.setSize(innerWidth,innerHeight)});
let t=0;function animate(){requestAnimationFrame(animate);t+=.01;pointer.x+=(pointer.tx-pointer.x)*.055;pointer.y+=(pointer.ty-pointer.y)*.055;
group.rotation.y+=.0048;group.rotation.x=Math.sin(t*.55)*.12+pointer.y*.38;group.rotation.z=pointer.x*.16;group.position.x=pointer.x*.28;group.position.y=Math.sin(t)*.08+pointer.y*.12;
core.scale.setScalar(1+Math.sin(t*1.4)*.025);inner.scale.setScalar(1+Math.sin(t*2.2)*.08);inner.rotation.y-=.008;wire.rotation.x-=.001;wire.rotation.y+=.002;shell.rotation.x+=.0009;shell.rotation.z-=.0012;sats.rotation.y-=.002;
group.children.forEach(c=>{if(c.userData.speed){c.rotation.z+=c.userData.speed;c.rotation.x+=c.userData.speed*.7}});
particles.rotation.y+=.00025;particles.rotation.x=pointer.y*.03;renderer.render(scene,camera);bgRenderer.render(bgScene,bgCam)}animate();
