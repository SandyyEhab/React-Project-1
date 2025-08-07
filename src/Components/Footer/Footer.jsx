import React from 'react'

export default function Footer() {
  return (
  <>
  <div className="flex flex-col md:flex-row bg-[#2c3e50] p-8 text-white text-center gap-8">
        <div className="flex-1">
          <h2 className="text-2xl mb-4 uppercase">Location</h2>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>

        <div className="flex-1">
          <h2 className="text-2xl mb-4 uppercase">Around the Web</h2>
          <div className="flex justify-center gap-4 text-xl">
            <a href="#" className="hover:text-gray-400">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-gray-400">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-gray-400">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" className="hover:text-gray-400">
              <i className="fas fa-globe"></i>
            </a>
          </div>
        </div>

        <div className="flex-1">
          <h2 className="text-2xl mb-4 uppercase">About Freelancer</h2>
          <p className="px-2">
            Freelance is a free to use, licensed Bootstrap theme created by Route
          </p>
        </div>
      </div>

      <div className="bg-[#1a252f] text-white text-center p-4 text-sm">
        <p>Copyright © Your Website 2025</p>
      </div>
  </>
  )
}
