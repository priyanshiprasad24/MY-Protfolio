VanillaTilt.init(document.querySelectorAll(".about-card,.skill-card,.project-card,.education-card,.certificate-card,.contact-box"),{

    max:12,

    speed:500,

    glare:true,

    "max-glare":0.15,

    scale:1.03

});
particlesJS("particles-js",{

    particles:{

        number:{
            value:80,
            density:{
                enable:true,
                value_area:800
            }
        },

        color:{
            value:"#00e1ff"
        },

        shape:{
            type:"circle"
        },

        opacity:{
            value:0.5
        },

        size:{
            value:3
        },

        line_linked:{
            enable:true,
            distance:150,
            color:"#00e1ff",
            opacity:0.3,
            width:1
        },

        move:{
            enable:true,
            speed:2
        }

    },

    interactivity:{

        events:{
            onhover:{
                enable:true,
                mode:"grab"
            }
        }

    }

});
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer({
canvas:document.querySelector("#bg3d"),
alpha:true
});

renderer.setSize(window.innerWidth,window.innerHeight);

camera.position.z=6;

const geometry=new THREE.IcosahedronGeometry(2,1);

const material=new THREE.MeshStandardMaterial({

color:0x00e1ff,

wireframe:true

});

const sphere=new THREE.Mesh(geometry,material);

scene.add(sphere);

const light=new THREE.PointLight(0xffffff,2);

light.position.set(5,5,5);

scene.add(light);

function animate(){

requestAnimationFrame(animate);

sphere.rotation.x+=0.002;

sphere.rotation.y+=0.003;

renderer.render(scene,camera);

}

animate();

window.addEventListener("resize",()=>{

camera.aspect=window.innerWidth/window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth,window.innerHeight);

});