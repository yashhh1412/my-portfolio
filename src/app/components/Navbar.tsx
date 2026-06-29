export default function Navbar() {

  return (

    <nav
      className="
      fixed
      top-0
      z-50
      flex
      w-full
      items-center
      justify-between
      px-8
      py-6
      bg-black/30
      backdrop-blur-xl
      "
    >

      <h1 className="text-2xl font-bold">
        Yash.dev
      </h1>


      <div
        className="
        hidden
        gap-8
        text-gray-300
        md:flex
        "
      >

        <a href="#home" className="hover:text-white">
          Home
        </a>


        <a href="#about" className="hover:text-white">
          About
        </a>


        <a href="#skills" className="hover:text-white">
          Skills
        </a>


        <a href="#projects" className="hover:text-white">
          Projects
        </a>


      </div>


    </nav>

  );

}