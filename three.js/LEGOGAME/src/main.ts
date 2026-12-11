import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { gsap } from 'gsap';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({ antialias: false ,alpha:true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

renderer.setClearColor(0x000000, 0);

const light = new THREE.AmbientLight(0xffffff);
scene.add(light);

//전역 변수
const start_position = 2.5
const end_position = -start_position
const text = document.querySelector<HTMLElement>('.text')!
const TIMIT_LIMIT = 10
let gameStat = 'loading'
let isLookingBackwards = true

type Size = { w: number; h: number; d: number };

function createCube(size: Size, positionX: number, rotY = 0, color = 0x24128400): THREE.Mesh {
    const geometry = new THREE.BoxGeometry(size.w, size.h, size.d);
    const material = new THREE.MeshBasicMaterial({ color: color });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.x = positionX;
    cube.rotation.y = rotY;
    scene.add(cube);
    return cube;
}

camera.position.z = 5;

const loader = new GLTFLoader();



function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

class Doll {
    // 모델이 로드되기 전에는 비어 있다
    doll!: THREE.Group;

    constructor() {
        loader.load("./lego/scene.gltf", (gltf) => {
            scene.add(gltf.scene);
            gltf.scene.scale.set(1, 1, 1);
            gltf.scene.position.set(0, 0, 0);
            this.doll = gltf.scene;
        })
    }

    lookBackward(): void {
        gsap.to(this.doll.rotation, { y: -3.15, duration: .45 })
        setTimeout(() => isLookingBackwards = true, 150)
    }
    lookForward(): void {
        gsap.to(this.doll.rotation, { y: 0, duration: .45 })
        setTimeout(() => isLookingBackwards = false, 450)
    }
    async start(): Promise<void> {
         this.lookBackward()
         await delay((Math.random() * 1000) + 1000)
         this.lookForward()
         await delay((Math.random() * 750) + 750)
         this.start()
        }
}

function createTrack(): void {
    createCube({ w: start_position * 2 + .2, h: 1.5, d: 1 }, 0, 0, 0x24127400).position.z = -1;
    createCube({ w: .2, h: 1.5, d: 1 }, start_position, -.35)
    createCube({ w: .2, h: 1.5, d: 1 }, end_position, .35)
}
createTrack()

class Player {
    player: THREE.Mesh;
    playerInfo: { positionX: number; velocity: number };

    constructor() {
        const geometry = new THREE.SphereGeometry( .45, 100, 20);
        const material = new THREE.MeshBasicMaterial({ color: 0x11483 });
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.z = 0.9
        sphere.position.x = start_position
        scene.add(sphere);
        this.player = sphere
        this.playerInfo = {
            positionX: start_position,
            velocity: 0
        }
    }

    run(): void {
        this.playerInfo.velocity = .03
    }

    stop(): void {
        gsap.to(this.playerInfo, {velocity: 0, duration: .1})
    }

    check(): void {
        if(this.playerInfo.velocity > 0 && !isLookingBackwards){
            // alert("You lose ! !")
            text.innerText = 'You lose ! !'
            gameStat = 'over'
        }
        if(this.playerInfo.positionX < end_position + .4){
            // alert("You win ! !")
            text.innerText = 'You win ! !'
            gameStat = 'over'
        }
    }

    update(): void {
        this.check()
        this.playerInfo.positionX -= this.playerInfo.velocity
        this.player.position.x = this.playerInfo.positionX

    }
}

const player = new Player()
let doll = new Doll()

async function init(): Promise<void> {
    await delay(500)
    text.innerText = "Starting in 3"
    await delay(500)
    text.innerText = "Starting in 2"
    await delay(500)
    text.innerText = "Starting in 1"
    await delay(500)
    text.innerText = "Lego ~ !!"
    startGame()


}

function startGame(): void {
    gameStat = 'started'
    let prograssBar = createCube({w: 5, h: .1,d: 1}, 0)
    prograssBar.position.y = 2.8
    gsap.to(prograssBar.scale, {x: 0, duration: TIMIT_LIMIT, ease: 'none'})
    doll.start()
    setTimeout(() => {
        if(gameStat != 'over'){
            text.innerText = 'Time over 🕰 !'
            gameStat = 'over'
        }
    }, TIMIT_LIMIT * 1000);
}

init()

setTimeout(() => {
    doll.start();
}, 1000);

function animate(): void {
    if(gameStat == 'over') return
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
    player.update()
}
animate();

window.addEventListener('resize', onWindowResize, false);

function onWindowResize(): void {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener('keydown', (e) => {
    if(gameStat != 'started') return
    if(e.key == 'ArrowLeft'){
        player.run()
    }
})
window.addEventListener('keyup', (e) => {
    if(e.key == 'ArrowLeft'){
        player.stop()
    }
})
