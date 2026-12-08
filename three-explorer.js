import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const canvas = document.querySelector('#specimen-canvas');
const loading = document.querySelector('#three-loading');
if (canvas) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e8f0ec');
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0.2, 7.2);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  } catch {
    loading.textContent = 'WebGL is unavailable here. Use the osteology photo gallery to review the specimens.';
    document.querySelectorAll('#specimen-select, #rotate-reset, #rotate-toggle').forEach(control => { control.disabled = true; });
  }
  if (renderer) initExplorer(renderer, scene, camera);
}

function initExplorer(renderer, scene, camera) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 3.4;
  controls.maxDistance = 12;
  controls.target.set(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x71877f, 2.0));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 7); scene.add(key);
  const fill = new THREE.DirectionalLight(0xb9d8d0, 1.1); fill.position.set(-5, 1, -4); scene.add(fill);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(3.1, 64), new THREE.MeshStandardMaterial({color:0xd9e5df, roughness:1}));
  floor.rotation.x = -Math.PI/2; floor.position.y = -1.8; scene.add(floor);
  let specimen = new THREE.Group(); scene.add(specimen);
  const gltfLoader = new GLTFLoader();
  let loadSequence = 0;
  const bone = new THREE.MeshStandardMaterial({color:0xe6d9bd, roughness:0.78});
  const boneLight = new THREE.MeshStandardMaterial({color:0xf0e7d5, roughness:0.72});
  const dark = new THREE.MeshStandardMaterial({color:0x263d43, roughness:0.9});
  const accent = new THREE.MeshStandardMaterial({color:0x75a99a, roughness:0.7});
  function ellipsoid(parent, pos, scale, mat=bone, segments=32) { const m=new THREE.Mesh(new THREE.SphereGeometry(1,segments,24),mat); m.position.set(...pos); m.scale.set(...scale); m.castShadow=true; m.receiveShadow=true; parent.add(m); return m; }
  function tube(parent, points, radius=.09, mat=bone) { const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))); const m=new THREE.Mesh(new THREE.TubeGeometry(curve,48,radius,10,false),mat); m.castShadow=true; parent.add(m); return m; }
  function makeSkull(){
    const g=new THREE.Group();
    ellipsoid(g,[0,.35,0],[1.35,1.48,1.02],boneLight,48);
    ellipsoid(g,[0,-.65,.35],[.88,.72,.68],bone);
    // Orbital openings and nasal aperture are schematic recesses.
    ellipsoid(g,[-.53,-.22,.88],[.34,.42,.13],dark);
    ellipsoid(g,[.53,-.22,.88],[.34,.42,.13],dark);
    ellipsoid(g,[0,-.58,.96],[.19,.36,.12],dark);
    // Zygomatic arches and mandible.
    tube(g,[[-.78,-.48,.62],[-1.02,-.62,.5],[-.93,-.83,.3]],.095,bone);
    tube(g,[[.78,-.48,.62],[1.02,-.62,.5],[.93,-.83,.3]],.095,bone);
    tube(g,[[-.65,-.92,.48],[-.5,-1.18,.55],[0,-1.28,.58],[.5,-1.18,.55],[.65,-.92,.48]],.12,bone);
    // Simplified sagittal and coronal suture traces.
    tube(g,[[0,1.55,.08],[0,1.2,.68],[0,.75,.94],[0,.25,.98]],.018,accent);
    tube(g,[[-1.05,.75,.22],[-.55,.88,.76],[0,.9,1.0],[.55,.88,.76],[1.05,.75,.22]],.018,accent);
    return g;
  }
  function makePelvis(){
    const g=new THREE.Group();
    // Simplified pelvic ring: paired iliac wings, acetabular regions and pubic arch.
    ellipsoid(g,[-.72,.15,0],[.72,1.05,.28],boneLight);
    ellipsoid(g,[.72,.15,0],[.72,1.05,.28],boneLight);
    ellipsoid(g,[-.72,-.58,.12],[.34,.42,.34],bone);
    ellipsoid(g,[.72,-.58,.12],[.34,.42,.34],bone);
    tube(g,[[-.95,-.2,.08],[-.92,-.9,.18],[-.55,-1.15,.25],[0,-.85,.3],[.55,-1.15,.25],[.92,-.9,.18],[.95,-.2,.08]],.12,bone);
    tube(g,[[-.72,-.55,.2],[-.4,-.95,.28],[0,-1.03,.3],[.4,-.95,.28],[.72,-.55,.2]],.08,boneLight);
    ellipsoid(g,[0,-.85,.18],[.23,.22,.2],accent);
    return g;
  }
  function makeFemur(){
    const g=new THREE.Group();
    const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,2.65,32),boneLight); shaft.position.y=0; shaft.rotation.z=-.12; shaft.castShadow=true; g.add(shaft);
    ellipsoid(g,[-.35,1.42,0],[.43,.42,.42],bone);
    ellipsoid(g,[-.62,1.62,0],[.32,.32,.32],boneLight);
    ellipsoid(g,[.33,-1.42,0],[.48,.38,.43],bone);
    ellipsoid(g,[-.2,-1.42,0],[.4,.38,.42],boneLight);
    tube(g,[[-.1,1.1,0],[-.22,.7,0],[-.18,.2,0]],.1,accent);
    return g;
  }
  const models={
    skull:{title:'Human skull',description:'Open-access 3D skull model with cranial vault, facial skeleton and hinged mandible. Rotate to inspect the specimen from different aspects.',landmarks:['Frontal bone','Parietal bones','Temporal bones','Orbits','Nasal aperture','Zygomatic arches','Mandible'],url:'./vendor/three/models/skull.glb',build:makeSkull,source:'Skull With Jaw – Human Anatomy and Education Kit; CC0 1.0 Universal.',sourceUrl:'https://3dassets.dev/assets/human-anatomy-and-education-kit-skull-with-jaw-f8a2f789'},
    pelvis:{title:'Human pelvis',description:'Open-access 3D adult pelvis model showing the hip bones and sacrum. Use it to review pelvic orientation and major morphological regions.',landmarks:['Iliac wings','Acetabula','Obturator foramina','Pubic symphysis','Sacrum','Greater sciatic notches'],url:'./vendor/three/models/pelvis.glb',build:makePelvis,source:'Pelvis – Human Anatomy and Education Kit; CC0 1.0 Universal.',sourceUrl:'https://3dassets.dev/assets/human-anatomy-and-education-kit-pelvis-9560fc48'},
    femur:{title:'Femur',description:'Open-access 3D adult femur model showing the head, neck, shaft and distal condyles.',landmarks:['Head','Fovea capitis','Neck','Greater trochanter','Lesser trochanter','Shaft','Medial and lateral condyles'],url:'./vendor/three/models/femur.glb',build:makeFemur,source:'Femur – Human Anatomy and Education Kit; CC0 1.0 Universal.',sourceUrl:'https://3dassets.dev/assets/human-anatomy-and-education-kit-femur-e326b7f6'}
  };
  let current='skull';
  function loadModel(name){
    current=name; const request=++loadSequence; scene.remove(specimen); specimen=new THREE.Group(); scene.add(specimen);
    const info=models[name];
    document.querySelector('#specimen-title').textContent=info.title;
    document.querySelector('#specimen-description').textContent=info.description;
    document.querySelector('#specimen-landmarks').innerHTML='<b>Landmarks to identify</b><ul>'+info.landmarks.map(x=>`<li>${x}</li>`).join('')+'</ul><p class="model-source">Model source: <a href="'+info.sourceUrl+'" target="_blank" rel="noopener">'+info.source+'</a></p>';
    if(loading){loading.textContent='Loading licensed 3D specimen…';loading.style.display='grid';}
    controls.target.set(0,0,0); camera.position.set(0,.2,7.2); controls.update();
    gltfLoader.load(info.url, (gltf)=>{
      if(request!==loadSequence)return;
      const root=gltf.scene; const box=new THREE.Box3().setFromObject(root); const center=box.getCenter(new THREE.Vector3()); const size=box.getSize(new THREE.Vector3());
      const maxDim=Math.max(size.x,size.y,size.z)||1; const factor=2.65/maxDim;
      root.scale.setScalar(factor); root.position.set(-center.x*factor,-center.y*factor,-center.z*factor);
      specimen.add(root);
      if(loading)loading.style.display='none';
    }, undefined, (error)=>{
      if(request!==loadSequence)return;
      console.warn('3D asset could not be loaded', error);
      const fallback=info.build(); specimen.add(fallback);
      if(loading){loading.textContent='External 3D model unavailable. Showing schematic model.';loading.style.display='grid';}
    });
  }
  function resize(){const w=canvas.clientWidth||640,h=canvas.clientHeight||420;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const ro=new ResizeObserver(resize); ro.observe(canvas); resize(); loadModel('skull');
  let auto=false; document.querySelector('#specimen-select').addEventListener('change',e=>loadModel(e.target.value));
  document.querySelector('#rotate-reset').addEventListener('click',()=>{loadModel(current);});
  document.querySelector('#rotate-toggle').addEventListener('click',e=>{auto=!auto;e.currentTarget.textContent=`Auto-rotate: ${auto?'on':'off'}`;e.currentTarget.setAttribute('aria-pressed',String(auto));});
  let canvasVisible = false;
  const visibility = new IntersectionObserver(entries => { canvasVisible = entries[0].isIntersecting; });
  visibility.observe(canvas);
  function animate() {
    if (!canvasVisible) return;
    if (auto) specimen.rotation.y += 0.003;
    controls.update();
    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(animate);
}
