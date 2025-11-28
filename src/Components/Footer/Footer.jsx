import React from 'react'
import style from './Footer.module.css'

export default function Footer() {
  return (
    <>
   

<footer class={`bg-neutral-primary-soft py-2 bg-primary/50  ${style.Footer}`} >
    <div class="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8 ">
        <div class="md:flex md:justify-between">
          <div class="mb-4 md:mb-0 grid grid-cols-3  text-center">
            <div class=" self-center  font-serif  ">
                  <span className=' text-4xl'>ReOwn </span> 
                  <h5 style={{width:"250px"}} className='text-gray-400'>Give Your items a new home</h5>
            </div>
                  
              
          </div>
          <div class={`grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-5 text-center `}>
              <div className='mr-10'>
                  <h2 class="mb-6 text-sm font-semibold text-heading ">Contact us</h2>
                  <ul class="text-body font-medium">
                      <li class="mb-4">
                          <a href="https://github.com/themesberg/flowbite" class="hover:underline ">WhatsAPP</a>
                      </li>
                      <li class="mb-4">
                          <a href="https://discord.gg/4eeurUVvTy" class="hover:underline">Facebook</a>
                      </li>
                      <li class="mb-4">
                          <a href="https://discord.gg/4eeurUVvTy" class="hover:underline">LinkedIn</a>
                      </li>
                      <li class="mb-4">
                          <a href="https://discord.gg/4eeurUVvTy" class="hover:underline">AboutUs</a>
                      </li>
                  </ul>
              </div>
              <div>
                  <h2 class="mb-6 text-sm font-semibold text-heading ">Help</h2>
                  <ul class="text-body font-medium w-40 ">
                      <li class="mb-4">
                          <a href="#" class="hover:underline">Customer Support</a>
                      </li>
                      <li class="mb-4">
                          <a href="#" class="hover:underline">Delivery Details </a>
                      </li>
                      <li class="mb-4">
                          <a href="#" class="hover:underline">Terms & Condition</a>
                      </li>
                      <li class="mb-4">
                          <a href="#" class="hover:underline">Privacy Policy </a>
                      </li>
                  </ul>
              </div>
          </div>
      </div>      
    </div>
</footer>

    </>
  )
}
