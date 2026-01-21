

const Navbar = () => {
  return (
      <nav className="bg-gray-100 shadow py-2 px-10">
          <div className="flex items-center justify-between">
              <h4 className="text-green-600 font-semibold">JobTask</h4>
              <ul className="flex gap-5 items-center">
                  <li>Home</li>
                  <li>Job</li>
                  <li>Company</li>
                  <li>Blog</li>
                  <li>Profile</li>
              </ul>
              <button className="bg-green-400 px-3 py-2 rounded-full transition hover:scale-105 duration-300">Sign In</button>
          </div>
    </nav>
  )
}

export default Navbar