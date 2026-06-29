"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import { projects } from "../data/projects";


export default function Home() {


const skills=[
"React",
"Next.js",
"JavaScript",
"TypeScript",
"Node.js",
"MongoDB"
];



const container = {
hidden:{
opacity:0
},

show:{
opacity:1,
transition:{
staggerChildren:0.15
}
}

};



const item = {

hidden:{
opacity:0,
y:50,
filter:"blur(10px)"
},

show:{
opacity:1,
y:0,
filter:"blur(0px)",
transition:{
duration:0.8
}
}

};



return (

<main className="
min-h-screen
overflow-hidden
bg-black
text-white
">



<Navbar />



{/* animated background */}


<motion.div

animate={{
x:[-100,100,-100],
y:[-50,80,-50]
}}

transition={{
duration:12,
repeat:Infinity
}}

className="
fixed
left-1/2
top-1/3
h-[600px]
w-[600px]
-translate-x-1/2
rounded-full
bg-purple-600/20
blur-[150px]
"

/>





{/* HERO */}



<section
id="home"
className="
relative
flex
min-h-screen
items-center
px-6
"
>



<div className="
mx-auto
grid
max-w-6xl
items-center
gap-16
md:grid-cols-2
">



<motion.div
variants={container}
initial="hidden"
animate="show"
>



<motion.p
variants={item}
className="text-purple-400"
>

Welcome to my portfolio

</motion.p>





<motion.h1
variants={item}
className="
mt-5
text-5xl
font-bold
md:text-8xl
"
>


Hi, I'm


<span className="
bg-gradient-to-r
from-purple-400
via-pink-400
to-purple-600
bg-clip-text
text-transparent
">

Yash

</span>


</motion.h1>





<motion.h2
variants={item}
className="
mt-6
text-3xl
text-gray-400
"
>

Full Stack Developer

</motion.h2>




<motion.p
variants={item}
className="
mt-6
max-w-lg
text-gray-400
"
>

I build futuristic web experiences,
scalable applications and beautiful
interfaces.

</motion.p>





<motion.div
variants={item}
className="
mt-10
flex
gap-5
"
>


<a
href="#projects"
className="
rounded-full
bg-white
px-8
py-3
text-black
transition
hover:scale-110
"
>

Projects

</a>


<a
href="#contact"
className="
rounded-full
border
border-white/30
px-8
py-3
backdrop-blur
transition
hover:bg-white
hover:text-black
"
>

Contact

</a>


</motion.div>




</motion.div>








{/* image */}



<motion.div


animate={{
y:[0,-20,0]
}}


transition={{
duration:5,
repeat:Infinity
}}


className="
flex
justify-center
"

>


<div className="
relative
h-[330px]
w-[330px]
rounded-full
border
border-white/20
p-2
shadow-2xl
"
>


<Image

src="/images/profile.png"

alt="profile"

fill

className="
rounded-full
object-cover
"

/>


</div>


</motion.div>





</div>


</section>







{/* ABOUT */}



<section
id="about"
className="
px-6
py-28
"
>


<motion.div

whileInView={{
opacity:1,
y:0
}}

initial={{
opacity:0,
y:50
}}

transition={{
duration:0.8
}}

className="
mx-auto
max-w-4xl
text-center
"

>


<h2 className="
text-5xl
font-bold
">

About Me

</h2>


<p className="
mt-8
text-lg
text-gray-400
">

A passionate developer creating
modern digital experiences using
cutting edge technologies.

</p>


</motion.div>


</section>









{/* SKILLS */}



<section
id="skills"
className="px-6 py-28"
>


<h2 className="
text-center
text-5xl
font-bold
">

Skills

</h2>




<div className="
mx-auto
mt-14
grid
max-w-5xl
gap-6
md:grid-cols-3
">


{
skills.map(skill=>(


<motion.div

whileHover={{
scale:1.08,
rotateX:8
}}

transition={{
type:"spring"
}}


key={skill}

className="
rounded-2xl
border
border-white/20
bg-white/5
p-8
text-center
backdrop-blur-xl
"

>

{skill}


</motion.div>


))
}


</div>


</section>










{/* PROJECTS */}



<section
id="projects"
className="
px-6
py-28
"
>


<h2 className="
text-center
text-5xl
font-bold
">

Projects

</h2>




<div className="
mx-auto
mt-14
grid
max-w-6xl
gap-8
md:grid-cols-3
">


{
projects.map(project=>(


<motion.div

whileHover={{
y:-15,
scale:1.03
}}

transition={{
type:"spring"
}}


key={project.title}

className="
rounded-3xl
border
border-white/20
bg-white/5
p-7
backdrop-blur-xl
"

>


<h3 className="
text-2xl
font-bold
">

{project.title}

</h3>



<p className="
mt-5
text-gray-400
">

{project.description}

</p>


</motion.div>


))
}



</div>


</section>






{/* CONTACT */}



<section
id="contact"
className="
px-6
py-28
text-center
"
>


<h2 className="
text-5xl
font-bold
">

Contact

</h2>


<p className="
mt-6
text-gray-400
">

Let's create something amazing.

</p>


</section>





<footer className="
border-t
border-white/10
py-8
text-center
text-gray-500
">

© 2026 Yash.dev

</footer>



</main>

)

}