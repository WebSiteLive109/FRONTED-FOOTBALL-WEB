import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        <div>
            <img src={assets.logo} className='mb-5 w-32' alt="" />
            <p className='w-full md:w-2/3 text-gray-600'>
           Sialkot Sport Football is the leading branding company, exporter, manufacturer of professional team sport Footballs, soccer and their related products. It is now reinforcing its image as a leading provider for lifestyle brands too.
The company provides a comprehensive product range covering multiple product categories to a wide spectrum of end-users including professionals, corporations, schools, clubs and amateurs as well as for public and commercial applications.
Sialkot Sport Football works equally in the manufacture, branding, distribution business, on a large capacity. A trust is built with our clients on scales of retail and branding. All our core values have placed us as leader in the Pakistan Sports market:


Community commitment:
- Nationwide marketing experience
- Nationwide retail business




<p className='w-full md:w-2/3 text-gray-600'>Payment Options:

- Visa
- Mastercard
- PayPal
- EasyPaisa
</p>
 </p>
        </div>


        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home   </li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
              
            </ul>
        </div>



        <div>         
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
          <li>Contact Given Below</li>
        
          <li>Gmail Or Email: -  sialkotsportfootballs202@gmail.com</li>
          <li> Instagram: -  Sialkot-Sport-Footballs202.instagram.com   </li>
          <li> FaceBook: -  Sialkot-Sport-Footballs202.facebook.com  </li>
         
          <li> Whatsapp : -  +92 345 1153460  </li>


          
        </ul>
        </div>




      </div>

        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2025@ sialkotsportfootballs.com - All Right Reserved. ® </p>
  

            <h4>
              


<p className='py-5 text-sm text-center'>Web Development:    HAIDER ZAIN.


</p>


</h4>

</div>


   </div>

  )
}

export default Footer





















