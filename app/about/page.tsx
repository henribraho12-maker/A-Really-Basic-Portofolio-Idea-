export default function About() {
  return (
    <main>
      <h1 className="text-4xl font-bold mb-4 w">
      Get To Know Me!
      </h1>
      <p>My name is Henry, and I am a software engineering student
         focused on frontend development. I work with Python,CSS,Javascript,Json,JsonC,React,Next.js
          and I am improving my skills in building clean, responsive web applications 
          and understanding modern JavaScript and component-based design.
        </p>
        <div className="mt-12">
  <h2 className="text-3xl font-bold mb-4">My Programming Languages & Skills </h2>

  <div className="grid gap-4">
    <div className="p-4 bg-zinc-900 rounded-lg">HTML & CSS & JavaScript</div>
    <div className="p-4 bg-zinc-900 rounded-lg">Python</div>
    <div className="p-4 bg-zinc-900 rounded-lg">React</div>
    <div className="p-4 bg-zinc-900 rounded-lg">Next.js</div>
    <div className="p-4 bg-zinc-900 rounded-lg">Json/JsonC</div>
    <div className="p-4 bg-zinc-900 rounded-lg">Java</div>
    <div className="p-4 bg-zinc-900 rounded-lg">Json/JsonC</div>
  </div>
</div>
      <div className="mt-12">
  <h2 className="text-3xl font-bold mb-6">
    Projects
  </h2>

  <div className="grid gap-4">
    <div className="p-4 bg-zinc-900 rounded-lg">
      Username And Password Manager -Python
    </div>

    <div className="p-4 bg-zinc-900 rounded-lg">
      Snake Game -Java
    </div>

    <div className="grid gap-4">
      <div className="p-4 bg-zinc-900 rounded-lg">
        Waybar Configuration - JsonC/CSS
      </div>
    </div>
  </div>
</div>
    </main>
  );
}