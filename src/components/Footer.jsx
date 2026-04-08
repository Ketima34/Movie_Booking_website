import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="px-6 pt-8 md:px-16 lg:px-36 w-full text-gray-300">
      
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500 pb-10">
        
        {/* LEFT */}
        <div className="md:max-w-96">
          <img
            src={assets.logo}
            alt="logo"
            className="h-11"
          />

          <p className="mt-6 text-sm">
            QuickShow is a leading online platform that connects customers with local service providers. 
            We offer a wide range of services, including home cleaning, plumbing, electrical work, and more. 
            Our mission is to make it easy for customers to find and book reliable service providers in their area.
          </p>

          <div className="flex items-center gap-2 mt-4">
            <img
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/googlePlayBtnBlack.svg"
              alt="google play"
              className="h-10 w-auto border border-white rounded"
            />
            <img
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/appleStoreBtnBlack.svg"
              alt="app store"
              className="h-10 w-auto border border-white rounded"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-1 flex items-start md:justify-end gap-20 md:gap-40">
          
          <div>
            <h2 className="font-semibold mb-5">Company</h2>
            <ul className="text-sm space-y-2">
              <li><a href="#">Home</a></li>
              <li><a href="#">About us</a></li>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">Privacy policy</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-5">Contact Problem</h2>
            <div className="text-sm space-y-2">
              <p>+855 012 345 678</p>
              <p>Namkea@gmail.com</p>
            </div>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <p className="pt-4 text-center text-sm pb-5">
        Display {new Date().getFullYear()} ©{" "}
        <a href="/">QuickShow</a>. All Rights Reserved.
      </p>

    </footer>
  )
}

export default Footer
